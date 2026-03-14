document.addEventListener("DOMContentLoaded", function () {
    const chatbotToggle = document.getElementById("chatbot-toggle");
    const chatbotWidget = document.getElementById("chatbot-widget");
    const closeChatbtn = document.getElementById("close-chat");
    const chatbotSendBtn = document.getElementById("chatbot-send");
    const chatbotInput = document.getElementById("chatbot-input");
    const chatbotMessages = document.getElementById("chatbot-messages");

    if (chatbotToggle) {
        chatbotToggle.addEventListener("click", () => {
            chatbotWidget.style.display = "flex";
            chatbotToggle.style.display = "none";
        });
    }

    if (closeChatbtn) {
        closeChatbtn.addEventListener("click", () => {
            chatbotWidget.style.display = "none";
            chatbotToggle.style.display = "block";
        });
    }

    if (chatbotSendBtn) {
        chatbotSendBtn.addEventListener("click", sendMessage);
    }
    
    if (chatbotInput) {
        chatbotInput.addEventListener("keypress", function (e) {
            if (e.key === "Enter") {
                sendMessage();
            }
        });
    }

    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message === "") return;

        appendMessage("You", message, "user-msg");
        chatbotInput.value = "";

        fetch("/chatbot", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        })
        .then(response => response.json())
        .then(data => {
            appendMessage("AI Health Assistant", data.response, "bot-msg");
        })
        .catch(error => {
            console.error("Error:", error);
            appendMessage("System", "Sorry, an error occurred.", "bot-msg");
        });
    }

    function appendMessage(sender, text, className) {
        const msgDiv = document.createElement("div");
        msgDiv.className = `message ${className}`;
        msgDiv.innerHTML = `<strong>${sender}:</strong> ${text}`;
        chatbotMessages.appendChild(msgDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
});
