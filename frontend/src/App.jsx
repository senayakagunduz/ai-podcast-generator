import { useState } from 'react'
import PodcastForm from './components/PodcastForm'
import ScriptOutput from './components/ScriptOutput'
import PodcastPlayer from './components/PodcastPlayer'

const API_BASE = '/api'

export default function App() {
  const [script, setScript] = useState('')
  const [wordCount, setWordCount] = useState(0)
  const [audioSegments, setAudioSegments] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async ({ topic, style, duration_minutes }) => {
    setIsLoading(true)
    setError('')
    setScript('')
    setAudioSegments([])

    try {
      const response = await fetch(`${API_BASE}/generate-script`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, style, duration_minutes })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to generate script')
      }

      setScript(data.script)
      setWordCount(data.word_count)

      // Generate audio
      const audioResponse = await fetch(`${API_BASE}/generate-audio`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script: data.script })
      })

      const audioData = await audioResponse.json()

      if (!audioResponse.ok) {
        throw new Error(audioData.detail || 'Failed to generate audio')
      }

      setAudioSegments(audioData.segments)

    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>AI Podcast Generator</h1>
          <p>Create engaging podcast scripts and audio in seconds</p>
        </header>

        <PodcastForm onGenerate={handleGenerate} isLoading={isLoading} />

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {script && <ScriptOutput script={script} wordCount={wordCount} />}
        {audioSegments.length > 0 && <PodcastPlayer audioSegments={audioSegments} />}
      </div>
    </div>
  )
}
