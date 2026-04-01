import { useState } from 'react'

export default function PodcastForm({ onGenerate, isLoading }) {
  const [topic, setTopic] = useState('')
  const [style, setStyle] = useState('conversational')
  const [duration, setDuration] = useState(5)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!topic.trim() || isLoading) return
    onGenerate({ topic: topic.trim(), style, duration_minutes: duration })
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="form-group">
        <label htmlFor="topic">Podcast Topic</label>
        <input
          type="text"
          id="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Enter your podcast topic..."
          disabled={isLoading}
          minLength={3}
          maxLength={500}
          required
        />
      </div>

      <div className="form-group">
        <label>Podcast Style</label>
        <div className="style-options">
          <div className="style-option">
            <input
              type="radio"
              id="interview"
              name="style"
              value="interview"
              checked={style === 'interview'}
              onChange={(e) => setStyle(e.target.value)}
              disabled={isLoading}
            />
            <label htmlFor="interview">Interview</label>
          </div>
          <div className="style-option">
            <input
              type="radio"
              id="conversational"
              name="style"
              value="conversational"
              checked={style === 'conversational'}
              onChange={(e) => setStyle(e.target.value)}
              disabled={isLoading}
            />
            <label htmlFor="conversational">Conversational</label>
          </div>
          <div className="style-option">
            <input
              type="radio"
              id="educational"
              name="style"
              value="educational"
              checked={style === 'educational'}
              onChange={(e) => setStyle(e.target.value)}
              disabled={isLoading}
            />
            <label htmlFor="educational">Educational</label>
          </div>
        </div>
      </div>

      <div className="form-group">
        <label>Duration</label>
        <div className="duration-slider">
          <input
            type="range"
            min="1"
            max="30"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            disabled={isLoading}
          />
          <span className="duration-value">{duration} min</span>
        </div>
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-full"
        disabled={isLoading || !topic.trim()}
      >
        {isLoading ? (
          <>
            <span className="loading-spinner"></span>
            Generating...
          </>
        ) : (
          'Generate Podcast'
        )}
      </button>
    </form>
  )
}
