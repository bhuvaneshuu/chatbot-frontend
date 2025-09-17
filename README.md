# Chatbot Frontend

A React frontend for the RAG-powered news chatbot.

## Prerequisites

- Node.js (v18+)
- Backend server running on `http://localhost:4000`

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

The frontend will start on `http://localhost:5173`

## Environment Variables

Create a `.env` file in the frontend directory:

```
VITE_API_BASE=http://localhost:4000/api
```

## Features

- Real-time chat interface
- Session management
- Chat history
- Error handling with user feedback
- Responsive design

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
