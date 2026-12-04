import { ArrowLeft, ArrowRight, Heart } from 'lucide-react'
import { useBirthday } from '../context/BirthdayContext'
import './WishesPage.css'

export function WishesPage({ onBack, onNext }) {
  const { profile, thankYouMessage, allWishes } = useBirthday()

  return (
    <div className="container wishes-page fade-in">
      <div className="page-intro">
        <span className="tag-pill">Page 2 · Grateful Wishes</span>
        <h1 className="page-title">Thank You & Birthday Wishes</h1>
        <p className="page-subtitle">
          Simple, heartfelt words of thanks and warm wishes for {profile.recipientName}.
        </p>
      </div>

      <article className="card thankyou-card">
        <h2 className="font-display">{thankYouMessage.title}</h2>
        <p className="thankyou-body">{thankYouMessage.body}</p>
        <p className="thankyou-closing">
          {thankYouMessage.closing} — <strong>{profile.senderName}</strong>
        </p>
      </article>

      <div className="wishes-bar">
        <h2 className="font-display">Wishes From Loved Ones</h2>
      </div>

      <div className="wishes-grid">
        {allWishes.map((wish) => (
          <article key={wish.id} className="card wish-box">
            <div className="wish-box-top">
              <Heart size={16} className="wish-heart" />
            </div>
            <p className="wish-text">“{wish.message}”</p>
            <strong className="wish-from">— {wish.from}</strong>
          </article>
        ))}
      </div>

      <div className="next-row">
        <button type="button" className="btn btn-outline" onClick={onBack}>
          <ArrowLeft size={16} />
          Back
        </button>
        <button type="button" className="btn btn-primary" onClick={onNext}>
          Next: Cake & Card
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
