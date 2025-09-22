# PackagePal - Lost Package Tracking Chatbot

**🚀 [Live Demo](https://yourusername.github.io/chatbot-2025/)** | **📁 [GitHub Repository](https://github.com/yourusername/chatbot-2025)**

*eGain Take-Home Assignment - Customer Service Chatbot Interaction Designer*

## Quick Start

### Live Demo
Visit the deployed version: **https://yourusername.github.io/chatbot-2025/**

### Local Setup
1. Clone this repository
2. Open `index.html` in your browser
3. No build process required!

### Demo Tracking Numbers
Try these sample tracking numbers to see different scenarios:
- `1Z999AA1234567890` - Package delivered
- `1Z999BB9876543210` - Package in transit (delayed)
- `1Z999CC1122334455` - Package lost
- `Any Random Number` - Invalid tracking number (error handling demo)

## Project Overview

## Features & Capabilities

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

