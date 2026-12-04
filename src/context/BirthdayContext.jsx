import { createContext, useContext, useEffect } from 'react'
import contentData from '../data/content.json'

const BirthdayContext = createContext(null)

export function BirthdayProvider({ children }) {
  const profile = contentData.profile

  useEffect(() => {
    document.title = `${profile.occasionBadge} — ${profile.recipientName}`
  }, [profile.occasionBadge, profile.recipientName])

  return (
    <BirthdayContext.Provider
      value={{
        profile,
        notifyEmail: import.meta.env.VITE_NOTIFY_EMAIL || contentData.notifications?.email || '',
        audioTracks: contentData.audioTracks,
        thankYouMessage: contentData.thankYouMessage,
        allWishes: contentData.wishes,
        finalBlessing: contentData.finalBlessing,
      }}
    >
      {children}
    </BirthdayContext.Provider>
  )
}

export function useBirthday() {
  const ctx = useContext(BirthdayContext)
  if (!ctx) {
    throw new Error('useBirthday must be used inside BirthdayProvider')
  }
  return ctx
}
