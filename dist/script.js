"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
class ChatNode {
    constructor(message, condition, options = [], quickActions = []) {
        this.message = message;
        this.options = options;
        this.quickActions = quickActions;
        this.condition = condition;
    }
}
const chatContainer = document.getElementById('chatContainer');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
// Load conversation flow from external JSON file
let conversationFlow = {};
let nodes = {};
let START_MESSAGE;
// Function mapping
const conditionFunctions = {
    validateOrderNumber: validateOrderNumber,
    validateInput: validateInput,
    alwaysTrue: () => 0
};
// Dynamic node creation
function createNodesFromConfig(config) {
    const nodes = {};
    // First pass: create all nodes
    Object.keys(config).forEach(id => {
        const nodeConfig = config[id];
        nodes[id] = new ChatNode(nodeConfig.message, conditionFunctions[nodeConfig.condition], [], nodeConfig.quickActions);
    });
    // Second pass: link options
    Object.keys(config).forEach(id => {
        const nodeConfig = config[id];
        nodes[id].options = nodeConfig.options.map(optionId => nodes[optionId]);
    });
    return nodes;
}
// Load conversation flow and initialize
function loadConversationFlow() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield fetch('conversation-flow.json');
            conversationFlow = yield response.json();
            nodes = createNodesFromConfig(conversationFlow);
            START_MESSAGE = nodes["start"];
            currentNode = START_MESSAGE;
            startingChat();
            messageInput.focus();
        }
        catch (error) {
            console.error('Error loading conversation flow:', error);
        }
    });
}
var currentNode;
function startingChat() {
    addMessage(currentNode.message);
}
function runNode(message) {
    currentNode = currentNode.options[currentNode.condition(message)];
}
// Initialize when page loads
loadConversationFlow();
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
    // Add quick action buttons if this is a bot message and has quick actions
    if (!isUser && currentNode.quickActions.length > 0) {
        const buttonsContainer = document.createElement('div');
        buttonsContainer.className = 'message user';
        buttonsContainer.style.cssText = 'justify-content: flex-end; margin-top: 10px;';
        const buttonsDiv = document.createElement('div');
        buttonsDiv.className = 'quick-actions';
        buttonsDiv.style.cssText = 'display: flex; flex-direction: column; gap: 8px; max-width: 70%;';
        currentNode.quickActions.forEach(action => {
            const button = document.createElement('button');
            button.textContent = action;
            button.style.cssText = 'padding: 10px 16px; background: #007bff; color: white; border: none; border-radius: 20px; cursor: pointer; font-size: 14px; transition: background-color 0.2s; width: 100%; text-align: left;';
            button.addEventListener('mouseenter', () => {
                button.style.backgroundColor = '#0056b3';
            });
            button.addEventListener('mouseleave', () => {
                button.style.backgroundColor = '#007bff';
            });
            button.addEventListener('click', () => {
                // Remove the quick action buttons
                buttonsContainer.remove();
                // Simulate user clicking the quick action
                addMessage(action, true);
                runNode(action);
                setTimeout(() => {
                    addMessage(currentNode.message);
                }, 500);
            });
            buttonsDiv.appendChild(button);
        });
        buttonsContainer.appendChild(buttonsDiv);
        chatContainer.appendChild(buttonsContainer);
    }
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
        return 1; // invalid
    }
}
function validateInput(input) {
    const trimmed = input.trim();
    if (trimmed === "I don't have an order number") {
        return 2; // no order number
    }
    else if (trimmed.length === 10) {
        return 0; // valid order number
    }
    else {
        return 1; // invalid order number
    }
}
