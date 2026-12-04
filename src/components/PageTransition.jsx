import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import './PageTransition.css'

const MESSAGES = [
  'Preparing birthday wishes...',
  'Adding a little sparkle...',
  'Almost ready...',
]

export function PageTransition({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [msgIdx, setMsgIdx] = useState(0)

  useEffect(() => {
    const start = Date.now()
    const duration = 1100
    const timer = setInterval(() => {
      const pct = Math.min(((Date.now() - start) / duration) * 100, 100)
      setProgress(pct)
      setMsgIdx(Math.min(Math.floor((pct / 100) * MESSAGES.length), MESSAGES.length - 1))
      if (pct >= 100) {
        clearInterval(timer)
        setTimeout(onComplete, 220)
      }
    }, 40)
    return () => clearInterval(timer)
  }, [onComplete])

  return (
    <div className="page-transition-overlay no-print" role="status" aria-live="polite">
      <div className="transition-box">
        <span className="transition-badge">
          <Sparkles size={18} />
        </span>
        <div className="transition-bar">
          <div className="transition-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <p>{MESSAGES[msgIdx]}</p>
      </div>
    </div>
  )
}
