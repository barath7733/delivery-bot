import os
from flask import Flask, jsonify, render_template, request
from dotenv import load_dotenv
from google import genai
from google.genai import types

from chatbot_config import BOT_NAME, MODEL_NAME, SYSTEM_PROMPT

load_dotenv()

app = Flask(__name__)

api_key = os.getenv("GEMINI_API_KEY")
if not api_key:
    raise RuntimeError(
        "GEMINI_API_KEY is missing. Create a .env file and add your Gemini API key."
    )

client = genai.Client(api_key=api_key)


@app.get("/")
def index():
    return render_template("index.html", bot_name=BOT_NAME)


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = data.get("message", "").strip()
    history = data.get("history", [])

    if not message:
        return jsonify({"error": "Please enter a message."}), 400

    # Keep only a small, well-formed conversation history from the browser.
    contents = []
    if isinstance(history, list):
        for item in history[-12:]:
            if not isinstance(item, dict):
                continue
            role = item.get("role")
            text = item.get("text")
            if role in {"user", "model"} and isinstance(text, str) and text.strip():
                contents.append(
                    types.Content(
                        role=role,
                        parts=[types.Part(text=text.strip())],
                    )
                )

    contents.append(
        types.Content(
            role="user",
            parts=[types.Part(text=message)],
        )
    )

    try:
        response = client.models.generate_content(
            model=MODEL_NAME,
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                temperature=0.3,
                max_output_tokens=700,
            ),
        )

        answer = (response.text or "").strip()
        if not answer:
            answer = "I couldn't generate a response right now. Please try again."

        return jsonify({"answer": answer})

    except Exception as exc:
        app.logger.exception("Gemini request failed")
        return jsonify(
            {
                "error": (
                    "Sorry, I couldn't connect to Gemini right now. "
                    "Check your API key, internet connection, and try again."
                )
            }
        ), 502


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
