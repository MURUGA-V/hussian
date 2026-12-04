import { ArrowRight, Sparkles } from 'lucide-react'
import { useBirthday } from '../context/BirthdayContext'
import { launchBirthdayBomb } from '../utils/celebrationEffects'
import './WelcomePage.css'

export function WelcomePage({ onNext }) {
  const { profile } = useBirthday()

  return (
    <div className="welcome-page fade-in">
      <section className="container welcome-hero">
        <div className="welcome-copy">
          <span className="tag-pill welcome-badge">
            <Sparkles size={13} />
            {profile.occasionBadge}
          </span>

          <p className="welcome-for">For {profile.recipientName}</p>
          <h1 className="font-display welcome-title">{profile.headline}</h1>
          <p className="welcome-sub">{profile.subheadline}</p>

          <div className="welcome-actions">
            <button type="button" className="btn btn-gold" onClick={launchBirthdayBomb}>
              <Sparkles size={16} />
              Celebrate!
            </button>
            <button type="button" className="btn btn-primary" onClick={onNext}>
              Open Birthday Wishes
              <ArrowRight size={16} />
            </button>
          </div>

          <p className="welcome-meta">
            {profile.celebrationDate} · {profile.senderName}
          </p>
        </div>

        <div className="welcome-photo-box">
          <img
            src={profile.heroImage}
            alt={`Birthday illustration for ${profile.recipientName}`}
            className="welcome-photo"
          />
        </div>
      </section>
    </div>
  )
}
