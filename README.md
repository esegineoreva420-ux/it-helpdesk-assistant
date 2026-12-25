
# IT Help Desk Assistant

An AI-powered IT support assistant built with the TensorPass AI Connect SDK. It helps users troubleshoot common Windows, networking, DNS, DHCP, and Microsoft 365 issues using a custom IT knowledge base.

## Project Overview

The IT Help Desk Assistant combines AI-powered responses with a structured troubleshooting knowledge base.

When a user submits a question, the AI can call the project's MCP tool, `search_it_knowledge`, to retrieve relevant troubleshooting information and use it to generate practical, step-by-step guidance.

## Features

- Windows internet connectivity troubleshooting
- DNS resolution troubleshooting
- DHCP and APIPA address troubleshooting
- Microsoft 365 sign-in troubleshooting
- Windows Blue Screen of Death (BSOD) guidance
- Step-by-step troubleshooting instructions
- Escalation recommendations for issues requiring further investigation

## How It Works

1. The user submits an IT support question through the chat interface.
2. TensorPass AI Connect makes the `search_it_knowledge` MCP tool available to the AI.
3. The MCP server searches the custom IT knowledge base.
4. Relevant troubleshooting information is returned to the AI.
5. The AI uses the retrieved information to formulate a helpful response.

## Technology Stack

- JavaScript (ES Modules)
- HTML and CSS
- Node.js
- TensorPass AI Connect Web Components
- Model Context Protocol (MCP)
- StackBlitz WebContainers

## Project Structure

- `index.html` — Chat interface and TensorPass integration.
- `server.mjs` — Node.js server and MCP tool handler.
- `catalog.mjs` — IT troubleshooting knowledge base and search logic.
- `catalog.test.mjs` — Tests for knowledge-base search.
- `cors.mjs` — Cross-origin request handling.
- `cors.test.mjs` — Tests for CORS handling.

## Getting Started

### Requirements

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/esegineoreva420-ux/it-helpdesk-assistant.git
cd it-helpdesk-assistant
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Open the local application at:

`http://localhost:7107`

### Testing

Run the project tests:

```bash
node --test
```

## Example Questions

- My Windows computer cannot connect to the internet. What should I check?
- Why is my computer receiving an APIPA address?
- How do I troubleshoot DNS resolution failures?
- I cannot sign in to Microsoft 365. What should I do?
- My Windows computer keeps displaying a blue screen. How can I investigate it?

## Project Status

Working MVP. The MCP knowledge-base search has been tested, and the chat interface has successfully retrieved IT troubleshooting information through TensorPass AI Connect.

## Author

**GitHub:** [@esegineoreva420-ux](https://github.com/esegineoreva420-ux)
