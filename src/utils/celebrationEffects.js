import confetti from 'canvas-confetti'

const GRAND_COLORS = ['#1B4D3E', '#2E6B58', '#C89B3C', '#E8C97A', '#FAF8F3']

export function launchBirthdayBomb() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  // Center celebratory bomb burst
  confetti({
    particleCount: 110,
    spread: 100,
    startVelocity: 45,
    origin: { x: 0.5, y: 0.55 },
    colors: GRAND_COLORS,
    scalar: 1.15,
  })

  // Side fireworks bursts
  setTimeout(() => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 65,
      startVelocity: 42,
      origin: { x: 0.12, y: 0.65 },
      colors: GRAND_COLORS,
    })
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 65,
      startVelocity: 42,
      origin: { x: 0.88, y: 0.65 },
      colors: GRAND_COLORS,
    })
  }, 180)

  // High top shower
  setTimeout(() => {
    confetti({
      particleCount: 65,
      spread: 120,
      startVelocity: 30,
      origin: { x: 0.5, y: 0.25 },
      colors: GRAND_COLORS,
    })
  }, 380)
}

export function launchSoftSparkle() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  confetti({
    particleCount: 35,
    spread: 60,
    startVelocity: 26,
    origin: { y: 0.58 },
    colors: GRAND_COLORS,
  })
}
