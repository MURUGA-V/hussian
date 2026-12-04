const OPENED_KEY = 'birthday_mail_opened_sent_v2'
const LAST_PAGE_KEY = 'birthday_mail_lastpage_sent_v2'

// Synchronous guards prevent React StrictMode double-mounts from firing twice
let openedInFlight = false
let lastPageInFlight = false

export function formatMinutesAndSeconds(ms) {
  const safeMs = Math.max(0, ms || 0)
  const totalSeconds = Math.floor(safeMs / 1000)
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  const decimalMins = (safeMs / 60000).toFixed(2)
  return `${mins}m ${secs}s (${decimalMins} mins)`
}

function isValidTargetEmail(email) {
  return Boolean(email && email.includes('@') && email !== 'YOUR_EMAIL_HERE')
}

function getDeviceSummary() {
  const ua = navigator.userAgent || ''
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)
  return `${isMobile ? 'Mobile' : 'Desktop'} (${window.screen.width}x${window.screen.height})`
}

async function postToFormSubmit(email, payload) {
  const cleanEmail = email.trim()
  const res = await fetch(`https://formsubmit.co/ajax/${cleanEmail}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    keepalive: true,
    body: JSON.stringify({
      _url: window.location.href,
      _captcha: 'false',
      ...payload,
    }),
  })

  let data = null
  try {
    data = await res.json()
  } catch {
    // Ignore non-JSON body
  }

  if (!res.ok || data?.success === 'false' || data?.success === false) {
    throw new Error(data?.message || `FormSubmit returned HTTP ${res.status}`)
  }

  return data
}

/**
 * Mail 1: Sent once when a visitor opens the birthday website.
 */
export async function sendSiteOpenedMail({ email, recipientName, startPage }) {
  if (!isValidTargetEmail(email)) return
  if (openedInFlight || sessionStorage.getItem(OPENED_KEY)) return

  openedInFlight = true

  try {
    const result = await postToFormSubmit(email, {
      _subject: `Birthday Website Opened (${recipientName})`,
      message: `Someone opened your birthday website for ${recipientName} on Page ${startPage + 1}.`,
      Event: 'Visitor opened the birthday website',
      Recipient: recipientName,
      'Starting Page': `Page ${startPage + 1}`,
      'Opened At': new Date().toLocaleString(),
      Device: getDeviceSummary(),
    })
    sessionStorage.setItem(OPENED_KEY, '1')
    console.info('[Birthday Mailer] Site-opened email sent:', result)
  } catch (err) {
    openedInFlight = false
    console.warn('[Birthday Mailer] Failed to send site-opened email:', err)
  }
}

/**
 * Mail 2: Sent once when the visitor reaches the last page (Page 3 · Cake & Card).
 */
export async function sendLastPageReachedMail({
  email,
  recipientName,
  pageDurationsMs,
  totalMs,
}) {
  if (!isValidTargetEmail(email)) return
  if (lastPageInFlight || sessionStorage.getItem(LAST_PAGE_KEY)) return

  lastPageInFlight = true
  const totalText = formatMinutesAndSeconds(totalMs)

  try {
    const result = await postToFormSubmit(email, {
      _subject: `${recipientName} Reached the Last Page! (Total: ${totalText})`,
      message: `Visitor reached the final page (Page 3) after spending ${totalText} on the site.`,
      Event: 'Visitor reached the last page (Page 3 - Cake & Card)',
      Recipient: recipientName,
      'Total Time Spent': totalText,
      'Page 1 (Welcome) Time': formatMinutesAndSeconds(pageDurationsMs[0] || 0),
      'Page 2 (Grateful Wishes) Time': formatMinutesAndSeconds(pageDurationsMs[1] || 0),
      'Page 3 (Cake & Card) Status': 'Arrived on final page',
      'Reached Last Page At': new Date().toLocaleString(),
      Device: getDeviceSummary(),
    })
    sessionStorage.setItem(LAST_PAGE_KEY, '1')
    console.info('[Birthday Mailer] Last-page email sent:', result)
  } catch (err) {
    lastPageInFlight = false
    console.warn('[Birthday Mailer] Failed to send last-page email:', err)
  }
}
