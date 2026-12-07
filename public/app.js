const messagearray = [];
async function Sendmessage(event) {
    event.preventDefault();
    const input = document.getElementById("textUserInput");
    const textUserInput = input.value.trim();
    if (textUserInput === "") {
        return;
    }
    input.value = "";
    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: textUserInput
            })
        });
        const result = await response.json();
        if (!response.ok) {
            throw new Error(result.error || "Something went wrong");
        }
        const botmessage = marked.parse(result.reply);
        const messageOb = {
            textUserInput: textUserInput,
            botMessage: botmessage
        };
        messagearray.push(messageOb);
        displayMessages();
    } catch (error) {
        console.error(error);
        alert("Unable to get a response. Please try again.");
        input.value = textUserInput;
    }
}

function displayMessages() {
    const chatBody = document.getElementById("loardMessage");
    chatBody.innerHTML = "";
    for (let i = 0; i < messagearray.length; i++) {
        chatBody.innerHTML += `
        <!-- User Message - Right Side -->
        <div class="d-flex justify-content-end">
            <div class="user-message">
                <p class="mb-0">${escapeHTML(messagearray[i].textUserInput)}</p>
            </div>
        </div>

        <div class="d-flex align-items-start gap-2">
            <img src="robot.png" class="bot-image">
            <div class="bot-text">
                ${messagearray[i].botMessage}
            </div>
        </div>
        `;
    }
    chatBody.scrollTop = chatBody.scrollHeight;
}
function escapeHTML(text) {
    return text.replace(/[&<>"']/g, function (char) {
        const entities = {"&": "&amp;","<": "&lt;",">": "&gt;",'"': "&quot;", "'": "&#039;"
        };
        return entities[char];
    });
}