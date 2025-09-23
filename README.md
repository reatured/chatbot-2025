# PackagePal - Lost Package Tracking Chatbot

### Live Demo
Visit the deployed version: **https://reatured.github.io/chatbot-2025/**


## Project Overview

Chatbot for customers to track a lost package.

## Features & Capabilities

1. **Interactive Chat Interface** - Clean, responsive chat UI with user/bot message differentiation
   ![Chat Interface](./images/chat-interface.png)

2. **External JSON Configuration** - Conversation flow managed via external JSON for easy maintenance
   ![JSON Configuration](./images/json-configuration.png)

3. **Multi-step Order Lookup** - Track packages using order number or phone/email combination
   ![Order Lookup](./images/order-lookup.png)
   By Phone Number and Email
   ![Order Lookup](./images/order-lookup2.png)
   By Order Number

4. **Quick Action Buttons** - Contextual buttons for common responses and navigation
   ![Quick Actions](./images/quick-actions.png)
   Controlled by adding quick action in JSON data:
   ![Quick Actions](./images/quick-actions2.png)

5. **Comprehensive Test Cases** - Visual test case list showing all available order data
   ![Test Cases](./images/test-cases.png)

6. **Smart Error Handling** - Handling edge cases
Message that handle wrong number format or no record order numbers, and after 3 wrong inputs, trigger the finding order by email and phone number message
   ![Error Handling](./images/error-handling.png)

7. **State Management** - Proper variable reset between conversations for clean sessions
   ![State Management](./images/state-management.png)

8. **Status-based Routing** - Different conversation paths based on package delivery status
   **Flow Diagram:**
   <iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="800" height="450" src="https://embed.figma.com/board/VSq4BTC3rPDc4e0ERmaj2g/Untitled?node-id=0-1&embed-host=share" allowfullscreen></iframe>

### Core Functionality


### Error Handling Examples
No Tracking Number: Transfer and record for further investigation with email updates leter
Invalid order number: Check for wrong format
Handle No Record: If there is no corresponding order record for the data

## Conversation Flow

```
📦 Package Tracking Initiation
│
├─ 🔢 Tracking Number Available
│  ├─ ✅ Valid Format → Database Lookup
│  │  ├─ 📍 In Transit (On Time) → Delivery Update
│  │  ├─ ⏰ In Transit (Delayed) → New ETA + Carrier Contact
│  │  ├─ ❌ Lost in Transit → File Claim + Replacement Options
│  │  └─ 📦 Delivered → Missing Package Investigation
│  └─ ❌ Invalid Format → Correction Help + Alternative Methods
│
└─ 📧 No Tracking Number
   └─ Alternative Lookup → Name/Email/Order Date → Manual Search
```

### Package Status Categories
- **In Transit (On Time)**: Normal delivery progress
- **In Transit (Delayed)**: Late but still moving
- **Stuck in Transit**: No movement for 2-3 days
- **Lost in Transit**: No scans for 5+ days
- **Delivered but Missing**: Investigating porch pirates/wrong address

## Technical Implementation

### Architecture
```
📁 Project Structure
├── index.html              # Main chat interface
├── src/
│   ├── css/
│   │   ├── styles.css      # Main styling
│   │   └── chat.css        # Chat-specific UI
│   ├── js/
│   │   ├── app.js          # Main application controller
│   │   ├── chatbot.js      # Conversation engine
│   │   ├── tracking.js     # Package tracking simulation
│   │   └── utils.js        # Helper functions
│   └── data/
│       ├── conversation-flow.json  # Conversation tree
│       ├── responses.json          # Bot response templates
│       └── mock-packages.json      # Sample tracking data
└── assets/                 # Images and icons
```


### Future Improvements 
- **AI Integration**: Natural language processing for better intent recognition
- **Real API Integration**: Connect to actual carrier tracking APIs
- **Multi-language Support**: Internationalization for global customer base
- **Voice Interface**: Speech recognition and text-to-speech capabilities
- **Admin Dashboard**: Analytics on common issues and conversation patterns
- **Integration Hooks**: Webhook support for CRM and ticketing systems

## Deployment


## Screenshots

