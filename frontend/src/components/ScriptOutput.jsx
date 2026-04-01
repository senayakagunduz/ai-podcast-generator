import { useState } from 'react'

export default function ScriptOutput({ script, wordCount }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(script)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  if (!script) return null

  return (
    <div className="card">
      <div className="script-header">
        <h3>Generated Script</h3>
        <span className="script-stats">
          {wordCount} words | {script.length} characters
        </span>
      </div>
      <div className="script-output">
        {script}
      </div>
      <div className="script-actions">
        <button onClick={handleCopy} className="btn btn-secondary">
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </button>
      </div>
    </div>
  )
}
