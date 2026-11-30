import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Resets scroll position on client-side route navigation so opening a new page
 * always starts at the top (or scrolls to the target hash section if present).
 */
export default function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation()
  const prevLocationRef = useRef(null)

  useEffect(() => {
    const prev = prevLocationRef.current
    prevLocationRef.current = { pathname, search }

    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }

    if (prev === null) return

    // Do not jump to top when only URL search/filter params change on the same page
    if (prev.pathname === pathname && prev.search !== search) return

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: prev.pathname === pathname ? 'smooth' : 'instant',
    })
  }, [pathname, search, hash, key])

  return null
}
