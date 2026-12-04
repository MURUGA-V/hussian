import { useState } from 'react'
import { ArrowLeft, Flame, Printer, RefreshCw, RotateCcw, Sparkles } from 'lucide-react'
import { useBirthday } from '../context/BirthdayContext'
import { launchBirthdayBomb, launchSoftSparkle } from '../utils/celebrationEffects'
import './CakeCardPage.css'

const CANDLES = [
  { id: 0, label: 'Health', lit: true },
  { id: 1, label: 'Joy', lit: true },
  { id: 2, label: 'Peace', lit: true },
  { id: 3, label: 'Love', lit: true },
  { id: 4, label: 'Success', lit: true },
]

const GOLD_DOTS = [
  { top: '14%', left: '38%', size: 5 },
  { top: '12%', left: '62%', size: 4 },
  { top: '18%', left: '78%', size: 6 },
  { top: '24%', left: '46%', size: 4 },
  { top: '22%', left: '88%', size: 5 },
  { top: '76%', left: '16%', size: 5 },
  { top: '82%', left: '34%', size: 4 },
  { top: '74%', left: '54%', size: 5 },
  { top: '86%', left: '62%', size: 4 },
  { top: '64%', left: '12%', size: 4 },
]

export function CakeCardPage({ onBack, onReplay }) {
  const { profile, finalBlessing } = useBirthday()
  const [candles, setCandles] = useState(CANDLES)

  const litCount = candles.filter((c) => c.lit).length
  const allOut = litCount === 0

  const blowOne = (id) => {
    setCandles((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, lit: false } : c))
      if (next.every((c) => !c.lit)) {
        launchBirthdayBomb()
      } else {
        launchSoftSparkle()
      }
      return next
    })
  }

  const blowAll = () => {
    setCandles((prev) => prev.map((c) => ({ ...c, lit: false })))
    launchBirthdayBomb()
  }

  return (
    <div className="container cake-page fade-in">
      <div className="page-intro no-print">
        <span className="tag-pill">Page 3 · Cake & Card</span>
        <h1 className="page-title">Make a Birthday Wish</h1>
        <p className="page-subtitle">
          Blow out the candles below and print or save your birthday gift card.
        </p>
      </div>

      <section className="cake-grid no-print">
        <div className="cake-img-box">
          <img src={profile.cakeImage} alt="Birthday cake" />
        </div>

        <div className="card cake-panel">
          <h2 className="font-display">
            {allOut ? `Happy Birthday, ${profile.recipientName}!` : 'Blow Out the Candles'}
          </h2>
          <p className="cake-sub">
            {allOut
              ? 'Your wish has been sent! May this year bring you lots of joy.'
              : 'Tap each candle or click the button below to blow them all out.'}
          </p>

          <div className="candle-row">
            {candles.map((c) => (
              <button
                key={c.id}
                type="button"
                className="candle-item"
                disabled={!c.lit}
                onClick={() => blowOne(c.id)}
                aria-label={`${c.label} candle ${c.lit ? 'lit' : 'out'}`}
              >
                <span className="flame-space">
                  {c.lit ? <span className="flame-dot" /> : <span className="smoke-dot" />}
                </span>
                <span className="wick-line" />
                <span className="wax-bar" />
                <span className="candle-name">{c.label}</span>
              </button>
            ))}
          </div>

          {!allOut ? (
            <button type="button" className="btn btn-primary" onClick={blowAll}>
              <Flame size={16} />
              Blow Out All Candles ({litCount} left)
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setCandles(CANDLES)}
            >
              <RefreshCw size={15} />
              Light Candles Again
            </button>
          )}
        </div>
      </section>

      {/* Gift-Card Style Birthday Card (inspired by gift-card-template-vector.jpg) */}
      <article className="gift-card-surface print-card">
        {/* Top-left gold diagonal ribbon */}
        <div className="gift-ribbon-tl" aria-hidden="true" />

        {/* Top-left 3D Gold Bow */}
        <svg
          className="gift-bow-svg"
          viewBox="0 0 140 140"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bowLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5D1" />
              <stop offset="48%" stopColor="#E5B964" />
              <stop offset="100%" stopColor="#9C6A1B" />
            </linearGradient>
            <linearGradient id="bowDeep" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F8DF9C" />
              <stop offset="55%" stopColor="#C99235" />
              <stop offset="100%" stopColor="#7C4E0E" />
            </linearGradient>
            <filter id="bowShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="2" dy="6" stdDeviation="5" floodColor="#5C3B09" floodOpacity="0.28" />
            </filter>
          </defs>

          <g filter="url(#bowShadow)" transform="translate(70, 70)">
            {/* Outer star petals */}
            <polygon points="0,-58 14,-20 -14,-20" fill="url(#bowLight)" />
            <polygon points="50,-32 14,-6 22,-26" fill="url(#bowDeep)" />
            <polygon points="56,16 18,12 22,-8" fill="url(#bowLight)" />
            <polygon points="24,54 2,18 22,12" fill="url(#bowDeep)" />
            <polygon points="-28,52 -4,18 -22,10" fill="url(#bowLight)" />
            <polygon points="-56,12 -18,10 -22,-10" fill="url(#bowDeep)" />
            <polygon points="-44,-38 -12,-10 -22,-26" fill="url(#bowLight)" />

            {/* Inner layered loops */}
            <polygon points="0,-42 18,-10 -18,-10" fill="url(#bowDeep)" />
            <polygon points="40,-10 10,10 10,-16" fill="url(#bowLight)" />
            <polygon points="18,40 -10,12 16,6" fill="url(#bowLight)" />
            <polygon points="-24,38 -14,6 8,14" fill="url(#bowDeep)" />
            <polygon points="-40,-12 -10,-16 -10,12" fill="url(#bowLight)" />

            {/* Center knot */}
            <circle cx="0" cy="0" r="14" fill="url(#bowLight)" stroke="#8F5D14" strokeWidth="1" />
            <circle cx="-3" cy="-3" r="5" fill="#FFF8DF" opacity="0.7" />
          </g>
        </svg>

        {/* Bottom-right gold diagonal ribbon corner */}
        <div className="gift-ribbon-br" aria-hidden="true" />

        {/* Scattered metallic gold dots */}
        {GOLD_DOTS.map((dot, idx) => (
          <span
            key={idx}
            className="gift-gold-dot"
            aria-hidden="true"
            style={{
              top: dot.top,
              left: dot.left,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
            }}
          />
        ))}

        {/* Clean Birthday Content */}
        <div className="gift-card-content">
          <p className="gift-card-kicker">Birthday Card</p>
          <p className="gift-card-date">{profile.celebrationDate}</p>
          <h2 className="font-display gift-card-recipient">{profile.recipientName}</h2>
          <h3 className="font-display gift-card-title">{finalBlessing.title}</h3>
          <p className="gift-card-msg">{finalBlessing.message}</p>
          <p className="gift-card-from">— {finalBlessing.from || profile.senderName}</p>
        </div>
      </article>

      <div className="card-actions no-print">
        <button type="button" className="btn btn-outline" onClick={onBack}>
          <ArrowLeft size={16} />
          Back
        </button>
        <button type="button" className="btn btn-gold" onClick={launchBirthdayBomb}>
          <Sparkles size={16} />
          Celebrate!
        </button>
        <button type="button" className="btn btn-outline" onClick={() => window.print()}>
          <Printer size={16} />
          Print / Save Card
        </button>
        <button type="button" className="btn btn-primary" onClick={onReplay}>
          <RotateCcw size={15} />
          Start Again
        </button>
      </div>
    </div>
  )
}
