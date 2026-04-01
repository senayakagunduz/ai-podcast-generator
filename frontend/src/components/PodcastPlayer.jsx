import { useState, useRef, useEffect } from 'react'

export default function PodcastPlayer({ audioSegments }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentSegment, setCurrentSegment] = useState(0)
  const [progress, setProgress] = useState(0)
  const audioRef = useRef(null)
  const sourceRef = useRef(null)

  useEffect(() => {
    if (!audioSegments || audioSegments.length === 0) return

    const audio = new Audio()
    audioRef.current = audio

    const updateProgress = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setProgress((audio.currentTime / audio.duration) * 100)
      }
    }

    audio.addEventListener('timeupdate', updateProgress)
    audio.addEventListener('ended', handleSegmentEnd)

    return () => {
      audio.removeEventListener('timeupdate', updateProgress)
      audio.removeEventListener('ended', handleSegmentEnd)
    }
  }, [audioSegments])

  useEffect(() => {
    if (!audioRef.current || !audioSegments || audioSegments.length === 0) return

    loadSegment(currentSegment)
  }, [currentSegment])

  const loadSegment = (index) => {
    if (!audioRef.current || !audioSegments[index]) return

    const audioData = atob(audioSegments[index])
    const arrayBuffer = new ArrayBuffer(audioData.length)
    const view = new Uint8Array(arrayBuffer)
    for (let i = 0; i < audioData.length; i++) {
      view[i] = audioData.charCodeAt(i)
    }

    const blob = new Blob([arrayBuffer], { type: 'audio/mp3' })
    const url = URL.createObjectURL(blob)

    if (sourceRef.current) {
      URL.revokeObjectURL(sourceRef.current)
    }
    sourceRef.current = url

    audioRef.current.src = url
    audioRef.current.load()
  }

  const handleSegmentEnd = () => {
    if (currentSegment < audioSegments.length - 1) {
      setCurrentSegment(prev => prev + 1)
    } else {
      setIsPlaying(false)
      setCurrentSegment(0)
      setProgress(0)
    }
  }

  const togglePlay = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (e) => {
    if (!audioRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = x / rect.width
    audioRef.current.currentTime = percentage * audioRef.current.duration
    setProgress(percentage * 100)
  }

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '00:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  if (!audioSegments || audioSegments.length === 0) return null

  return (
    <div className="card audio-player">
      <div className="audio-info">
        <span>Segment {currentSegment + 1} of {audioSegments.length}</span>
        <span>{audioRef.current ? formatTime(audioRef.current.duration) : '--:--'}</span>
      </div>
      <div className="audio-progress" onClick={handleSeek}>
        <div className="audio-progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <div className="audio-controls">
        <button onClick={() => setCurrentSegment(0)} disabled={currentSegment === 0}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
          </svg>
        </button>
        <button className="play-btn" onClick={togglePlay}>
          {isPlaying ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
        </button>
        <button onClick={() => setCurrentSegment(audioSegments.length - 1)} disabled={currentSegment === audioSegments.length - 1}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
