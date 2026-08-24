# LogiMate — Delivery & Logistics Assistant

A beginner-friendly, local-only AI chatbot for Delivery & Logistics, built with:

- Python
- Flask
- HTML, CSS, JavaScript
- Google GenAI Python SDK
- Gemini

No React, Node.js, FastAPI, Docker, Render, Netlify, AWS, or cloud deployment configuration is included.

## Project structure

```text
delivery-logistics-assistant/
├── app.py
├── chatbot_config.py
├── requirements.txt
├── .env.example
├── .gitignore
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── style.css
    └── script.js
```

## 1. Open the project in VS Code

Extract the ZIP and open the `delivery-logistics-assistant` folder in VS Code.

Open **Terminal → New Terminal**.

## 2. Create a virtual environment

### Windows PowerShell

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, you can run the project with the venv's Python directly, or use Command Prompt:

```cmd
python -m venv .venv
.venv\Scripts\activate
```

### macOS / Linux

```bash
python3 -m venv .venv
source .venv/bin/activate
```

## 3. Install dependencies

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

## 4. Create the `.env` file

Copy `.env.example` to `.env`.

### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

### Windows Command Prompt

```cmd
copy .env.example .env
```

### macOS / Linux

```bash
cp .env.example .env
```

Open `.env` and replace:

```text
GEMINI_API_KEY=your_gemini_api_key_here
```

with your actual Gemini API key.

**Never commit or share `.env`.** It is already included in `.gitignore`.

## 5. Run the chatbot

```bash
python app.py
```

You should see Flask start on:

```text
http://127.0.0.1:5000
```

Open that address in your browser.

## 6. Stop the chatbot

In the VS Code terminal, press:

```text
Ctrl + C
```

## Notes

- The browser talks to the Flask `/api/chat` route.
- Flask sends the conversation to Gemini using the official `google-genai` Python SDK.
- The Gemini API key is loaded only from the `.env` environment variable.
- The chatbot does not have access to live courier tracking systems or private order databases.
- For live shipment information, users must rely on the relevant courier's official tracking system or provide shipment details that are safe to share.

## Troubleshooting

### `GEMINI_API_KEY is missing`

Make sure:
1. The file is named exactly `.env`.
2. It is in the same folder as `app.py`.
3. It contains `GEMINI_API_KEY=...`.
4. You restarted `python app.py` after creating or changing `.env`.

### `ModuleNotFoundError`

Activate the virtual environment and run:

```bash
pip install -r requirements.txt
```

### Gemini request errors

Check that:
- Your API key is valid.
- Your computer has an internet connection.
- The selected Gemini model is available to your API account.
