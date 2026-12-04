import { useCallback, useEffect, useRef, useState } from 'react'
import { Music, SkipForward, Sparkles, VolumeX } from 'lucide-react'
import { useBirthday } from '../context/BirthdayContext'
import './StepControls.css'

export function StepControls({ currentPage, totalPages }) {
  const { audioTracks } = useBirthday()
  const [trackIndex, setTrackIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [songToast, setSongToast] = useState('')

  const audioRef = useRef(null)
  const manuallyPausedRef = useRef(false)
  const longPressTimerRef = useRef(null)
  const longPressTriggeredRef = useRef(false)

  const tracks = audioTracks?.length
    ? audioTracks
    : [
        { id: 1, title: 'Anu Leaves Church Score', url: '/audio/bgm2.mp3' },
        { id: 2, title: 'Background Melody', url: '/audio/bgm1.mpeg' },
      ]

  const activeTrack = tracks[trackIndex % tracks.length]

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = 0.2
    if (!manuallyPausedRef.current) {
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false))
    }
  }, [trackIndex])

  useEffect(() => {
    const startOnInteraction = () => {
      if (!audioRef.current || playing || manuallyPausedRef.current) return
      audioRef.current.volume = 0.2
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => {})
    }
    window.addEventListener('pointerdown', startOnInteraction)
    window.addEventListener('keydown', startOnInteraction)
    return () => {
      window.removeEventListener('pointerdown', startOnInteraction)
      window.removeEventListener('keydown', startOnInteraction)
    }
  }, [playing])

  const switchSong = useCallback(() => {
    const next = (trackIndex + 1) % tracks.length
    setTrackIndex(next)
    manuallyPausedRef.current = false
    setPlaying(true)
    setSongToast(`Playing: ${tracks[next].title}`)
    setTimeout(() => setSongToast(''), 2400)
  }, [trackIndex, tracks])

  const togglePlay = async () => {
    if (!audioRef.current) return
    try {
      if (playing) {
        audioRef.current.pause()
        manuallyPausedRef.current = true
        setPlaying(false)
      } else {
        manuallyPausedRef.current = false
        audioRef.current.volume = 0.2
        await audioRef.current.play()
        setPlaying(true)
      }
    } catch {
      // Ignore autoplay errors
    }
  }

  const onPressStart = () => {
    longPressTriggeredRef.current = false
    longPressTimerRef.current = setTimeout(() => {
      longPressTriggeredRef.current = true
      switchSong()
    }, 500)
  }

  const onPressEnd = (e) => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
    if (!longPressTriggeredRef.current) {
      togglePlay()
    }
    e.preventDefault()
  }

  return (
    <>
      <audio ref={audioRef} src={activeTrack.url} loop preload="auto" />

      {/* Top Left: Background Music Controls */}
      <div className="step-top-left no-print">
        <button
          type="button"
          onMouseDown={onPressStart}
          onMouseUp={onPressEnd}
          onMouseLeave={() => {
            if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current)
          }}
          onTouchStart={onPressStart}
          onTouchEnd={onPressEnd}
          className={`step-circle-btn ${playing ? 'is-playing' : ''}`}
          aria-label={playing ? 'Pause music' : 'Play music'}
          title={`Song ${trackIndex + 1}: ${activeTrack.title} • Click Play/Pause • Long press to switch`}
        >
          {playing ? <Music size={17} /> : <VolumeX size={17} />}
          <span className="step-track-num">{trackIndex + 1}</span>
        </button>

        <button
          type="button"
          className="step-circle-sm"
          onClick={switchSong}
          aria-label="Switch song"
          title="Switch song"
        >
          <SkipForward size={13} />
        </button>

        {songToast && <div className="step-song-toast">{songToast}</div>}
      </div>

      {/* Top Right: Read-Only Progress Dots */}
      <div className="step-top-right no-print" aria-label={`Page ${currentPage + 1} of ${totalPages}`}>
        <div className="step-progress-pill">
          <Sparkles size={13} className="step-sparkle" />
          <div className="step-dots">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <span
                key={idx}
                className={`step-dot ${
                  idx < currentPage ? 'is-done' : idx === currentPage ? 'is-current' : ''
                }`}
              />
            ))}
          </div>
          <span className="step-count">
            {currentPage + 1}/{totalPages}
          </span>
        </div>
      </div>
    </>
  )
}
