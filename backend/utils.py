"""Helper functions for AI Podcast Generator"""
import re


def validate_topic(topic: str) -> str:
    """Validate and sanitize topic input"""
    if not topic or len(topic.strip()) < 3:
        raise ValueError("Topic must be at least 3 characters")
    if len(topic) > 500:
        raise ValueError("Topic must be less than 500 characters")
    # Remove any potentially harmful characters
    sanitized = re.sub(r'[<>{}]', '', topic.strip())
    return sanitized


def format_script(script: str, style: str) -> str:
    """Format script for audio output"""
    # Clean up extra whitespace
    script = re.sub(r'\n{3,}', '\n\n', script)
    script = script.strip()

    # Add pauses markers for natural speech
    script = re.sub(r'\.', '... ', script)
    script = re.sub(r'\?', '... ', script)
    script = re.sub(r'!', '... ', script)

    return script


def split_for_audio(text: str, max_length: int = 5000) -> list[str]:
    """Split long text into chunks for TTS API limits"""
    # Split by sentences for cleaner breaks
    sentences = re.split(r'(?<=[.!?])\s+', text)

    chunks = []
    current_chunk = ""

    for sentence in sentences:
        if len(current_chunk) + len(sentence) > max_length:
            if current_chunk:
                chunks.append(current_chunk.strip())
            current_chunk = sentence
        else:
            current_chunk += " " + sentence if current_chunk else sentence

    if current_chunk:
        chunks.append(current_chunk.strip())

    return chunks


def format_duration(seconds: int) -> str:
    """Format seconds to MM:SS"""
    minutes = seconds // 60
    secs = seconds % 60
    return f"{minutes:02d}:{secs:02d}"
