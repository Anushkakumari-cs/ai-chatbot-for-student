function sendMessage() {

    let input = document.getElementById("user-input");

    let message = input.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user");

    input.value = "";

    fetch("/chat", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            message: message
        })

    })

    .then(response => response.json())

    .then(data => {

        addMessage(data.response, "bot");

    })

    .catch(error => {

        console.error(error);

        addMessage(
            "Something went wrong. Please try again.",
            "bot"
        );

    });
}


function addMessage(message, sender) {

    let chatBox = document.getElementById("chat-box");

    let messageDiv = document.createElement("div");

    messageDiv.className = sender + "-message";

    messageDiv.innerText = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}


document.getElementById("user-input")
    .addEventListener("keypress", function(event) {

        if (event.key === "Enter") {

            sendMessage();

        }

    });