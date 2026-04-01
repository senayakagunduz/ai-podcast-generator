# AI Podcast Generator - Specification

## 1. Project Overview

- **Project Name**: AI Podcast Generator
- **Type**: Full-stack web application (FastAPI + React)
- **Core Functionality**: Generate podcast scripts and audio from topic prompts using AI
- **Target Users**: Content creators, marketers, educators

## 2. Backend Specification

### Tech Stack
- **Framework**: FastAPI
- **AI Integration**: Anthropic Claude API
- **Audio**: gTTS (Google Text-to-Speech) or ElevenLabs API

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/generate-script` | Generate podcast script from topic |
| POST | `/api/generate-audio` | Convert script to audio |
| GET | `/api/health` | Health check |

### Request/Response Shapes

**POST /api/generate-script**
```json
{
  "topic": "string",
  "style": "interview | conversational | educational",
  "duration_minutes": 5
}
```

**POST /api/generate-audio**
```json
{
  "script": "string"
}
```

### Helper Functions (utils.py)
- `validate_topic(topic)` - Validate and sanitize input
- `format_script(script, style)` - Format script for audio
- `split_for_audio(text)` - Split long text into chunks for TTS

## 3. Frontend Specification

### Tech Stack
- **Framework**: React (Vite)
- **Styling**: CSS Modules
- **HTTP Client**: Fetch API

### Components

#### PodcastForm.jsx
- Topic input field
- Style selector (radio buttons)
- Duration slider
- Generate button with loading state

#### ScriptOutput.jsx
- Display generated script
- Copy to clipboard button
- Word/character count

#### PodcastPlayer.jsx
- Audio playback controls (play/pause/seek)
- Progress bar
- Duration display

### App.jsx Structure
- Header with app title
- Main content area with form and outputs
- Responsive layout

## 4. Visual Design

### Color Palette
- **Primary**: #6366F1 (Indigo)
- **Secondary**: #EC4899 (Pink)
- **Background**: #0F172A (Dark slate)
- **Surface**: #1E293B (Slate)
- **Text Primary**: #F8FAFC
- **Text Secondary**: #94A3B8
- **Accent**: #22D3EE (Cyan)

### Typography
- **Headings**: Inter
- **Body**: Inter
- **Monospace**: JetBrains Mono (for code/script display)

### Layout
- Single page application
- Centered container (max-width: 800px)
- Card-based component design

## 5. File Structure

```
ai-podcast-generator/
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── utils.py
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── components/
│   │       ├── PodcastForm.jsx
│   │       ├── PodcastPlayer.jsx
│   │       └── ScriptOutput.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .env
└── README.md
```

## 6. Acceptance Criteria

- [ ] Backend starts without errors
- [ ] Frontend builds without errors
- [ ] Script generation works with valid API key
- [ ] Audio playback works in browser
- [ ] UI is responsive and matches dark theme
- [ ] Error handling for API failures
