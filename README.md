# Anti-Gravity RAG PDF AI

A full-stack web application designed with an Anti-Gravity UI theme for AI-powered PDF interaction. Built using Next.js (TailwindCSS) and FastAPI.

## Project Structure

- `frontend/`: Next.js web application with a glassmorphism and floating "Anti-Gravity" UI.
- `backend/`: FastAPI implementation for file uploading, PDF parsing, chunking, OpenAI embeddings, ChromaDB usage, and Langchain retrieval.

## Setup Instructions

### Backend Setup

1. **Install Python 3.9+** and create a virtual environment:
   ```bash
   cd backend
   python -m venv venv
   # Activate virtual environment
   # Windows:
   venv\Scripts\activate
   ```
2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```
3. **Set Environment Variables**:
   Copy `.env.example` to `.env` and fill in your OpenAI API Key.
   ```bash
   copy .env.example .env
   ```
4. **Run the server**:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```
   The backend will be available at http://localhost:8000

### Frontend Setup

Since `npm` / `node` may not be installed on this machine initially, please ensure Node.js (version 18+) is installed before running these commands.

1. **Install Node.js & npm** from [nodejs.org](https://nodejs.org/).
2. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
   The frontend will be available at http://localhost:3000

## Features
- Drag-and-drop PDF upload UI.
- Automated extraction, chunking (1000 tokens / 200 overlap), and ChromaDB embedding via OpenAI.
- Glassmorphism Chat interface enforcing AI responses are *only* using document context, or replying "The information is not available in the uploaded document." if the answer is not found.
