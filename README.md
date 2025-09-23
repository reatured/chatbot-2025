# Lost Package Tracking Chatbot

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-blue?style=for-the-badge&logo=github)](https://reatured.github.io/chatbot-2025/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)]()
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)]()
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=GitHub%20Pages&logoColor=white)]()


## Project Overview

A simple chatbot handling customers' question about a lost package. Build with HTML/CSS/TypeScript

### Key Highlights


## ✨ Features & Capabilities

1. **Interactive Chat Interface** - Clean, responsive chat UI with user/bot message differentiation
   ![Chat Interface](./images/chat-interface.png)

---

2. **Multi-step Order Lookup** - Track packages using order number or phone/email combination
   ![Order Lookup](./images/order-lookup.png)
   By Phone Number and Email

   ![Order Lookup](./images/order-lookup2.png)
   By Order Number

---

3. **Quick Action Buttons** - Contextual buttons for common responses and navigation
   ![Quick Actions](./images/quick-actions.png)

   Controlled by adding quick action in JSON data:
   ![Quick Actions](./images/quick-actions2.png)

---

4. **Smart Error Handling** - Handling edge cases
   Message that handle wrong number format or no record order numbers, and after 3 wrong inputs, trigger the finding order by email and phone number message
   ![Error Handling](./images/error-handling.png)

   


## Conversation Flow
![Status Routing](./images/status-routing.png)

   **Flow Diagram:**
   

   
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

**Tech Stack:** HTML + CSS + TypeScript + JSON Configuration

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


## Future Improvements
1. Handle more edge cases.
2. Optimize conversation flow JSON file and conversation populating functions, so more conversation flows can be quickly added.
3. On each reply node, add 3-5 different styles of bot messages to add some randomness, so that the conversation feels more organic.
4. Connect an AI API in the backend so the chatbot can handle a more diverse range of requests. 

