# PackagePal - Lost Package Tracking Chatbot

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge&logo=github)](https://reatured.github.io/chatbot-2025/)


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

   ![Status Routing](./images/status-routing.png)

   **Flow Diagram:**
   <iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="800" height="450" src="https://embed.figma.com/board/VSq4BTC3rPDc4e0ERmaj2g/Untitled?node-id=0-1&embed-host=share" allowfullscreen></iframe>


## Conversation Flow

```
📦 Package Tracking Initiation, asking for tracking number, or phone + email, then search order records
│
├─ 🔢 Tracking Number Available
│  ├─ ✅ Valid Format → Database Lookup
│  │  ├─ 📍 In Transit (On Time) → Delivery Update
│  │  ├─ ⏰ Not Shipped Yet: Say sorry about hte delay 
│  │  └─ 📦 Delivered : May be lost, offer 2 options: get refund or get 2nd shipment
│  └─ ❌ Invalid Format → Ask for input again
│
└─ 📧 No Tracking Number
   └─ Alternative Lookup → Name/Email/Order Date → Manual Search
```

## Technical Implementation
HTML + CSS + TypeScript

### Architecture
```
📁 Project Structure
├── index.html                    # Main chat interface
├── styles.css                    # Complete UI styling
├── src/
│   └── script.ts                 # TypeScript source code
├── dist/
│   └── script.js                 # Compiled JavaScript
├── conversation-flow.json        # External conversation tree configuration
├── order-data.json              # Mock order database (20 test orders)
├── images/                      # Screenshots and documentation images
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Project documentation
```


### Future Improvements 
- **AI Integration**: Natural language processing for better intent recognition
- **Real API Integration**: Connect to actual carrier tracking APIs
- **Multi-language Support**: Internationalization for global customer base
- **Voice Interface**: Speech recognition and text-to-speech capabilities
- **Admin Dashboard**: Analytics on common issues and conversation patterns
- **Integration Hooks**: Webhook support for CRM and ticketing systems

