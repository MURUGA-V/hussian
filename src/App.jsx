import { useCallback, useEffect, useRef, useState } from 'react'
import { PageTransition } from './components/PageTransition'
import { StepControls } from './components/StepControls'
import { BirthdayProvider, useBirthday } from './context/BirthdayContext'
import { CakeCardPage } from './pages/CakeCardPage'
import { WelcomePage } from './pages/WelcomePage'
import { WishesPage } from './pages/WishesPage'
import { launchBirthdayBomb } from './utils/celebrationEffects'
import { sendLastPageReachedMail, sendSiteOpenedMail } from './utils/visitorMailer'

const TOTAL_PAGES = 3

function BirthdayFlow() {
  const { profile, notifyEmail } = useBirthday()

  const [currentPage, setCurrentPage] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const p = Number.parseInt(params.get('page') ?? '0', 10)
    return Number.isFinite(p) && p >= 0 && p < TOTAL_PAGES ? p : 0
  })

  const [transitioning, setTransitioning] = useState(false)
  const [pendingPage, setPendingPage] = useState(null)

  const visitStartRef = useRef(Date.now())
  const pageStartRef = useRef(Date.now())
  const currentPageRef = useRef(currentPage)
  const pageTimesRef = useRef({ 0: 0, 1: 0, 2: 0 })

  const flushCurrentPageTime = useCallback(() => {
    const now = Date.now()
    const elapsed = now - pageStartRef.current
    const activeIdx = currentPageRef.current
    pageTimesRef.current[activeIdx] = (pageTimesRef.current[activeIdx] || 0) + elapsed
    pageStartRef.current = now
  }, [])

  useEffect(() => {
    sendSiteOpenedMail({
      email: notifyEmail,
      recipientName: profile.recipientName,
      startPage: currentPageRef.current,
    })
  }, [notifyEmail, profile.recipientName])

  useEffect(() => {
    currentPageRef.current = currentPage
    if (currentPage === TOTAL_PAGES - 1) {
      const totalMs = Date.now() - visitStartRef.current
      sendLastPageReachedMail({
        email: notifyEmail,
        recipientName: profile.recipientName,
        pageDurationsMs: { ...pageTimesRef.current },
        totalMs,
      })
    }
  }, [currentPage, notifyEmail, profile.recipientName])

  const syncUrl = (pageIndex) => {
    const nextUrl = `${window.location.pathname}?page=${pageIndex}`
    window.history.replaceState({ path: nextUrl }, '', nextUrl)
  }

  const goToPage = useCallback(
    (pageIndex, withBomb = false) => {
      flushCurrentPageTime()
      const clamped = Math.max(0, Math.min(pageIndex, TOTAL_PAGES - 1))
      if (withBomb) {
        launchBirthdayBomb()
      }
      setPendingPage(clamped)
      setTransitioning(true)
    },
    [flushCurrentPageTime]
  )

  const handleTransitionComplete = useCallback(() => {
    if (pendingPage !== null) {
      pageStartRef.current = Date.now()
      setCurrentPage(pendingPage)
      syncUrl(pendingPage)
      setPendingPage(null)
    }
    setTransitioning(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pendingPage])

  const selectPageImmediate = useCallback(
    (pageIndex) => {
      flushCurrentPageTime()
      const clamped = Math.max(0, Math.min(pageIndex, TOTAL_PAGES - 1))
      setCurrentPage(clamped)
      syncUrl(clamped)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [flushCurrentPageTime]
  )

  const renderPage = () => {
    switch (currentPage) {
      case 0:
        return <WelcomePage onNext={() => goToPage(1, true)} />
      case 1:
        return <WishesPage onBack={() => selectPageImmediate(0)} onNext={() => goToPage(2, true)} />
      case 2:
        return (
          <CakeCardPage
            onBack={() => selectPageImmediate(1)}
            onReplay={() => goToPage(0)}
          />
        )
      default:
        return <WelcomePage onNext={() => goToPage(1, true)} />
    }
  }

  return (
    <div className="site-shell">
      <StepControls currentPage={currentPage} totalPages={TOTAL_PAGES} />

      <main className="site-main" style={{ paddingTop: '4.5rem', paddingBottom: '3rem' }}>
        {renderPage()}
      </main>

      {transitioning && <PageTransition onComplete={handleTransitionComplete} />}
    </div>
  )
}

export default function App() {
  return (
    <BirthdayProvider>
      <BirthdayFlow />
    </BirthdayProvider>
  )
}
