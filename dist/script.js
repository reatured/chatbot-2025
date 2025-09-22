"use strict";
const chatContainer = document.getElementById('chatContainer');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
//message nodes
const validate_Order_Number = {
    message: "Checking with your order now..",
    options: [],
    quickActions: [],
    condition: validateOrderNumber
};
const invalidate_Order_Number = {
    message: "Sorry, this is not a valid number, try again",
    options: [],
    quickActions: [],
    condition: validateOrderNumber
};
const START_MESSAGE = {
    message: "Can I Get your order number?",
    options: [validate_Order_Number, invalidate_Order_Number],
    quickActions: [],
    condition: validateOrderNumber
};
var currentNode = START_MESSAGE;
function startingChat() {
    addMessage(currentNode.message);
}
function runNode(message) {
    currentNode = currentNode.options[currentNode.condition(message)];
}
startingChat();
messageInput.focus();
function sendMessage() {
    const message = messageInput.value.trim();
    if (message === '')
        return;
    runNode(message);
    addMessage(message, true);
    messageInput.value = '';
    setTimeout(() => {
        addMessage(currentNode.message);
    }, 500);
}
function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = content;
    messageDiv.appendChild(messageContent);
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}
sendButton.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});
function validateOrderNumber(input) {
    const trimmed = input.trim();
    if (trimmed.length === 10) {
        return 0; // valid
    }
    else {
        return 1; // invalid - still returns 0 since you only have one option
    }
}
