class ChatNode {
    public message: string;
    public options: ChatNode[];
    public quickActions: string[];
    public condition: (input: string) => number;

    constructor(
        message: string,
        condition: (input: string) => number,
        options: ChatNode[] = [],
        quickActions: string[] = []
    ) {
        this.message = message;
        this.options = options;
        this.quickActions = quickActions;
        this.condition = condition;
    }
}

interface actionButton{
    message: string;
    result: number;
}

const chatContainer = document.getElementById('chatContainer') as HTMLElement;
const messageInput = document.getElementById('messageInput') as HTMLInputElement;
const sendButton = document.getElementById('sendButton') as HTMLButtonElement;

// JSON conversation flow configuration
interface NodeConfig {
    id: string;
    message: string;
    condition: string;
    options: string[];
    quickActions: string[];
}

// Load conversation flow from external JSON file
let conversationFlow: { [key: string]: NodeConfig } = {};
let nodes: { [key: string]: ChatNode } = {};
let START_MESSAGE: ChatNode;

// Function mapping
const conditionFunctions: { [key: string]: (input: string) => number } = {
    validateOrderNumber: validateOrderNumber,
    validateInput: validateInput,
    alwaysTrue: () => 0
};

// Dynamic node creation
function createNodesFromConfig(config: { [key: string]: NodeConfig }): { [key: string]: ChatNode } {
    const nodes: { [key: string]: ChatNode } = {};

    // First pass: create all nodes
    Object.keys(config).forEach(id => {
        const nodeConfig = config[id];
        nodes[id] = new ChatNode(
            nodeConfig.message,
            conditionFunctions[nodeConfig.condition],
            [],
            nodeConfig.quickActions
        );
    });

    // Second pass: link options
    Object.keys(config).forEach(id => {
        const nodeConfig = config[id];
        nodes[id].options = nodeConfig.options.map(optionId => nodes[optionId]);
    });

    return nodes;
}

// Load conversation flow and initialize
async function loadConversationFlow() {
    try {
        const response = await fetch('conversation-flow.json');
        conversationFlow = await response.json();
        nodes = createNodesFromConfig(conversationFlow);
        START_MESSAGE = nodes["start"];
        currentNode = START_MESSAGE;
        startingChat();
        messageInput.focus();
    } catch (error) {
        console.error('Error loading conversation flow:', error);
    }
}

var currentNode: ChatNode;

function startingChat(){
    addMessage(currentNode.message);
}

function runNode(message: string){
    currentNode = currentNode.options[currentNode.condition(message)]
}

// Initialize when page loads
loadConversationFlow();

function sendMessage(): void {
    const message = messageInput.value.trim();
    if (message === '') return;

    runNode(message);

    addMessage(message, true);
    messageInput.value = '';

    setTimeout(() => {
        addMessage(currentNode.message);
    }, 500);
}

function addMessage(content: string, isUser: boolean = false): void {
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

messageInput.addEventListener('keypress', function(e: KeyboardEvent): void {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function validateOrderNumber(input: string): number{
    const trimmed = input.trim();
    if (trimmed.length === 10) {
        return 0; // valid
    } else {
        return 1; // invalid
    }
}

function validateInput(input: string): number{
    const trimmed = input.trim();
    if (trimmed === "I don't have an order number") {
        return 2; // no order number
    } else if (trimmed.length === 10) {
        return 0; // valid order number
    } else {
        return 1; // invalid order number
    }
}





