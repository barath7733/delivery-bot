const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.getElementById("chatMessages");
const typingIndicator = document.getElementById("typingIndicator");
const sendButton = document.getElementById("sendButton");
const clearChatButton = document.getElementById("clearChat");

let history = [];

function addMessage(role, text) {
    const row = document.createElement("div");
    row.className = `message-row ${role === "user" ? "user-row" : "bot-row"}`;

    const avatar = document.createElement("div");
    avatar.className = `avatar ${role === "user" ? "user-avatar" : "bot-avatar"}`;
    avatar.textContent = role === "user" ? "You" : "L";
    avatar.setAttribute("aria-hidden", "true");

    const bubble = document.createElement("div");
    bubble.className = `message ${role === "user" ? "user-message" : "bot-message"}`;

    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    bubble.appendChild(paragraph);

    if (role === "user") {
        row.appendChild(bubble);
        row.appendChild(avatar);
    } else {
        row.appendChild(avatar);
        row.appendChild(bubble);
    }

    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function setLoading(isLoading) {
    typingIndicator.classList.toggle("hidden", !isLoading);
    sendButton.disabled = isLoading;
    messageInput.disabled = isLoading;

    if (isLoading) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

function resetChat() {
    history = [];
    chatMessages.innerHTML = `
        <div class="message-row bot-row">
            <div class="avatar bot-avatar" aria-hidden="true">L</div>
            <div class="message bot-message">
                <p>Hi! I’m LogiMate. I can help with delivery, shipment, routing, warehouse, tracking concepts, and logistics operations.</p>
            </div>
        </div>
    `;
    messageInput.value = "";
    messageInput.focus();
    autoResize();
}

async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message || sendButton.disabled) return;

    addMessage("user", message);
    history.push({ role: "user", text: message });

    messageInput.value = "";
    autoResize();
    setLoading(true);

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message,
                history
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed.");
        }

        const answer = data.answer || "I couldn't generate a response.";
        addMessage("model", answer);
        history.push({ role: "model", text: answer });

        // Keep browser payload small.
        if (history.length > 14) {
            history = history.slice(-14);
        }
    } catch (error) {
        addMessage("model", `Sorry, something went wrong. ${error.message}`);
    } finally {
        setLoading(false);
        messageInput.focus();
    }
}

function autoResize() {
    messageInput.style.height = "auto";
    messageInput.style.height = `${Math.min(messageInput.scrollHeight, 140)}px`;
}

chatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage();
});

messageInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
});

messageInput.addEventListener("input", autoResize);
clearChatButton.addEventListener("click", resetChat);

autoResize();
messageInput.focus();
