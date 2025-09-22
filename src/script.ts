interface MessageNode {
    message: string;
    options: MessageNode[];
    quickActions: [];
    condition: (input: string) => number;
}

interface actionButton{
    message: string; 
    result: number; 
}

const chatContainer = document.getElementById('chatContainer') as HTMLElement;
const messageInput = document.getElementById('messageInput') as HTMLInputElement;
const sendButton = document.getElementById('sendButton') as HTMLButtonElement;

//message nodes

const validate_Order_Number: MessageNode = {
    message: "Checking with your order now..",
    options: [],
    quickActions: [],
    condition: validateOrderNumber
};

const invalidate_Order_Number: MessageNode = {
    message: "Sorry, this is not a valid number, try again",
    options: [],
    quickActions: [],
    condition: validateOrderNumber
};

const START_MESSAGE: MessageNode = {
    message: "Can I Get your order number?",
    options: [validate_Order_Number, invalidate_Order_Number],
    quickActions: [],
    condition: validateOrderNumber
};

var currentNode = START_MESSAGE; 

function startingChat(){
    addMessage(currentNode.message);
}

function runNode(message: string){
    currentNode = currentNode.options[currentNode.condition(message)]
}


startingChat();
messageInput.focus();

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
        return 1; // invalid - still returns 0 since you only have one option
    }
}





