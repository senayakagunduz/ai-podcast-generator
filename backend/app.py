"""FastAPI backend for AI Podcast Generator"""
import os
import base64
from io import BytesIO
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import ollama

from utils import validate_topic, format_script, split_for_audio


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan handler"""
    print("Starting AI Podcast Generator API...")
    yield
    print("Shutting down...")


app = FastAPI(
    title="AI Podcast Generator",
    description="Generate podcast scripts and audio using AI",
    version="1.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ScriptRequest(BaseModel):
    topic: str = Field(..., min_length=3, max_length=500)
    style: str = Field(default="conversational", pattern="^(interview|conversational|educational)$")
    duration_minutes: int = Field(default=5, ge=1, le=30)


class AudioRequest(BaseModel):
    script: str = Field(..., min_length=10)


@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "ai-podcast-generator"}


@app.post("/api/generate-script")
async def generate_script(request: ScriptRequest):
    """Generate a podcast script from topic"""
    try:
        validated_topic = validate_topic(request.topic)

        style_prompts = {
            "interview": "You are hosting an engaging interview podcast. Include host questions and guest responses.",
            "conversational": "You are hosting a friendly, casual conversation about this topic.",
            "educational": "You are teaching listeners about this topic in an clear, engaging way."
        }

        prompt = f"""Create a podcast script about: {validated_topic}

Style: {style_prompts.get(request.style, style_prompts['conversational'])}

Target duration: approximately {request.duration_minutes} minutes.

Format the script as a natural conversation with clear speaker labels like:
[HOST]: Hello everyone...
[HOST]: Today we're going to talk about...

Make it engaging, informative, and natural sounding."""

        response = ollama.generate(
            model="llama3.2",
            prompt=prompt,
            options={"num_predict": 2048}
        )

        script_text = response['response']
        formatted_script = format_script(script_text, request.style)

        return {
            "success": True,
            "script": formatted_script,
            "word_count": len(formatted_script.split()),
            "topic": validated_topic,
            "style": request.style
        }

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Script generation failed: {str(e)}")


@app.post("/api/generate-audio")
async def generate_audio(request: AudioRequest):
    """Convert script to audio"""
    try:
        from gtts import gTTS

        chunks = split_for_audio(request.script)
        audio_segments = []

        for i, chunk in enumerate(chunks):
            # Clean markdown formatting
            clean_text = chunk.replace('[HOST]:', '').replace('[GUEST]:', '').replace('*', '')
            clean_text = clean_text.strip()

            if len(clean_text) < 10:
                continue

            tts = gTTS(text=clean_text, lang='en', slow=False)
            audio_buffer = BytesIO()
            tts.write_to_fp(audio_buffer)
            audio_buffer.seek(0)

            audio_segments.append(base64.b64encode(audio_buffer.read()).decode())

        return {
            "success": True,
            "segments": audio_segments,
            "segment_count": len(audio_segments)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Audio generation failed: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
