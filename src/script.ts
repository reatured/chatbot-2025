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

// Load conversation flow from external JSON file
let conversationFlow: any = {};
let nodes: { [key: string]: ChatNode } = {};
let START_MESSAGE: ChatNode;
let orderData: any = {};

// Function mapping
const conditionFunctions: { [key: string]: (input: string) => number } = {
    validateOrderNumber: validateOrderNumber,
    validateInput: validateInput,
    validateTrackingInput: validateTrackingInput,
    checkOrderStatus: checkOrderStatus,
    selectResolution: selectResolution,
    alwaysTrue: () => 0
};

// Dynamic node creation
function createNodesFromConfig(config: any): { [key: string]: ChatNode } {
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
        nodes[id].options = nodeConfig.options.map((optionId: string) => nodes[optionId]);
    });

    return nodes;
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

    // Remove any existing quick action buttons
    const existingButtons = chatContainer.querySelectorAll('.quick-actions');
    existingButtons.forEach(buttonContainer => {
        buttonContainer.parentElement?.remove();
    });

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
            button.style.cssText = 'padding: 10px 16px; background: #6c757d; color: white; border: none; border-radius: 20px; cursor: pointer; font-size: 14px; transition: background-color 0.2s; width: 100%; text-align: left;';

            button.addEventListener('mouseenter', () => {
                button.style.backgroundColor = '#007bff';
            });

            button.addEventListener('mouseleave', () => {
                button.style.backgroundColor = '#6c757d';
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

function validateTrackingInput(input: string): number{
    const trimmed = input.trim();
    if (trimmed === "I don't have my order number" || trimmed === "I tried for 3+ times") {
        return 2; // no tracking number
    } else if (trimmed.length === 10) {
        return 0; // valid tracking number
    } else {
        return 1; // invalid tracking number
    }
}

function checkOrderStatus(input: string): number{
    // Check if input is a valid tracking number and get its status
    if (!orderData.orders) {
        return 0; // default to not shipped
    }

    const order = orderData.orders.find((order: any) =>
        order.orderNumber === input.trim()
    );

    if (order) {
        switch (order.status) {
            case "not shipped":
                return 0;
            case "shipped":
                return 1;
            case "delivered":
                return 2;
            default:
                return 0;
        }
    }

    // If order not found, simulate random status for demo
    const random = Math.random();
    if (random < 0.33) {
        return 0; // not shipped
    } else if (random < 0.66) {
        return 1; // shipped
    } else {
        return 2; // delivered
    }
}

function selectResolution(input: string): number{
    const trimmed = input.trim();
    if (trimmed === "Get refund") {
        return 0; // get refund
    } else if (trimmed === "Get a second shipment (you can keep this first one if you find it later)") {
        return 1; // get reshipment
    } else {
        return 0; // default to refund
    }
}

function findOrderWithPhoneAndEmail(phone: string, email: string): any {
    if (!orderData.orders) {
        return null;
    }

    const order = orderData.orders.find((order: any) =>
        order.customerPhone === phone && order.customerEmail === email
    );

    if (order) {
        return {
            found: true,
            orderNumber: order.orderNumber,
            status: order.status,
            items: order.items,
            deliveryAddress: order.deliveryAddress,
            deliveryDate: order.deliveryDate,
            estimatedDelivery: order.estimatedDelivery
        };
    }

    return { found: false };
}

// Data loading functions
async function loadOrderData() {
    try {
        const response = await fetch('order-data.json');
        orderData = await response.json();
    } catch (error) {
        console.error('Error loading order data:', error);
    }
}

async function loadConversationFlow() {
    try {
        const response = await fetch('conversation-flow.json');
        conversationFlow = await response.json();
        nodes = createNodesFromConfig(conversationFlow);
        START_MESSAGE = nodes["start"];
        currentNode = START_MESSAGE;

        // Also load order data
        await loadOrderData();

        startingChat();
        messageInput.focus();
    } catch (error) {
        console.error('Error loading conversation flow:', error);
    }
}

// Initialize when page loads
loadConversationFlow();
