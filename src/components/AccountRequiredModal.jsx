import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Lock, X, ArrowUpRight } from 'lucide-react'
import { buildPortalAuthUrl } from '../lib/portalApps'

export default function AccountRequiredModal({
  isOpen,
  projectName = '',
  nextPath = '/portal',
  onClose,
}) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const signUpHref = buildPortalAuthUrl('/portal/signup', nextPath)
  const signInHref = buildPortalAuthUrl('/portal/signin', nextPath)

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 sm:p-6 bg-[#121315]/75 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-required-title"
        className="w-full max-w-lg rounded-[28px] bg-white text-[#121315] m-shadow overflow-hidden"
      >
        {/* Top Dark Band */}
        <div className="bg-[#121315] text-white p-6 sm:p-7 space-y-4 border-t-4 border-[#FFD100]">
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD100] text-[#121315] text-xs font-medium">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>SELENS Student Portal access</span>
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close account required dialog"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-[#121315] text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-1.5">
            {projectName && (
              <p className="m-text-6 text-[#a2a7ae] truncate">{projectName}</p>
            )}
            <h2 id="account-required-title" className="m-text-5 text-white">
              To fully view or unlock, kindly create an account.
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-5">
          <p className="m-text text-[#4d5158]">
            You are currently viewing the public overview teaser. Create a SELENS Student Portal account using your official{' '}
            <strong className="font-medium text-[#121315]">@msugensan.edu.ph</strong> email — or sign in if you already have one — to unlock full project details, rosters, and apps.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link to={signUpHref} onClick={onClose} className="m-btn">
              <span className="m-btn__label">
                <span>Create account</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
            <Link to={signInHref} onClick={onClose} className="m-btn-2 m-btn-2--mist">
              <span className="m-btn-2__label">Sign in</span>
            </Link>
          </div>

          <div className="pt-3 border-t border-[#cdd0d4] flex items-center justify-between gap-3">
            <span className="text-xs text-[#4d5158]">
              Requires your @msugensan.edu.ph email &amp; student ID
            </span>
            <button
              type="button"
              onClick={onClose}
              className="m-link text-xs font-medium text-[#4d5158] hover:text-[#121315] shrink-0 cursor-pointer"
            >
              View teaser only
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
