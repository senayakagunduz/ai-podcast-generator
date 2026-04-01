# AI Podcast Generator

Generate engaging podcast scripts and audio from any topic using AI.

## Setup

### 1. Install Ollama

```bash
brew install ollama
ollama pull llama3.2
```

### 2. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Start the backend server:

```bash
uvicorn app:app --reload --port 8000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Features

- Generate podcast scripts from any topic using **Ollama (Llama 3.2)**
- Choose from 3 styles: Interview, Conversational, Educational
- Adjustable duration (1-30 minutes)
- Text-to-speech audio generation
- Built-in audio player
- Copy script to clipboard

## Tech Stack

- **Backend**: FastAPI, Ollama (Llama 3.2), gTTS
- **Frontend**: React, Vite, CSS Modules

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/generate-script` | Generate podcast script |
| POST | `/api/generate-audio` | Convert script to audio |
