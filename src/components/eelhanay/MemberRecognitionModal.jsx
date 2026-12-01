import { useEffect, useRef, useState } from 'react'
import { X, Award, Check, Copy, MapPin, Calendar, Users } from 'lucide-react'
import { EELHANAY_EVENT, EELHANAY_TEAMS } from '../../data/eelhanay'

export default function MemberRecognitionModal({
  member,
  onClose,
  onFilterToTeam,
}) {
  const closeButtonRef = useRef(null)
  const [copiedMemberId, setCopiedMemberId] = useState(null)

  const team = member
    ? EELHANAY_TEAMS.find((t) => t.id === member.teamId)
    : null
  const copied = Boolean(member && copiedMemberId === member.id)

  useEffect(() => {
    if (!member) return undefined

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
  }, [member, onClose])

  if (!member || !team) return null

  const handleCopyLink = async () => {
    try {
      const shareUrl = new URL(window.location.href)
      shareUrl.searchParams.set('team', member.teamId)
      shareUrl.searchParams.set('member', member.id)
      await navigator.clipboard.writeText(shareUrl.toString())
      setCopiedMemberId(member.id)
    } catch {
      setCopiedMemberId(null)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-[#121315]/75 backdrop-blur-sm"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-card-title"
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white text-[#121315] m-shadow"
      >
        {/* Top Dark Identity Band */}
        <div
          style={{ borderTopColor: team.accent }}
          className="bg-[#121315] text-white p-6 sm:p-8 space-y-5 border-t-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/website-assets/university-seal.png"
                alt=""
                className="w-7 h-7 object-contain"
              />
              <img
                src="/website-assets/coe-logo.png"
                alt=""
                className="w-7 h-7 object-contain"
              />
              <img
                src="/website-assets/selens-logo.png"
                alt=""
                className="w-7 h-7 object-contain"
              />
              <span className="m-text-6 text-[#a2a7ae] pl-1">
                SELENS · MSU-General Santos
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close participant card"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-[#121315] text-white inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#121315] text-xs font-medium">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-black/15"
                  style={{ backgroundColor: team.accent }}
                  aria-hidden="true"
                />
                <span>{team.name} · {team.colorName}</span>
              </span>
              <span className="px-3 py-1 rounded-full bg-white/12 text-[#FFD100] text-xs font-medium tabular-nums">
                Roster #{String(member.rosterNumber).padStart(2, '0')} of {team.memberCount}
              </span>
            </div>

            <h2 id="member-card-title" className="m-text-3 text-white break-words">
              {member.displayName}
            </h2>

            <p className="m-text-6 text-[#a2a7ae]">
              Led by {team.portrayalLabel}
            </p>
          </div>
        </div>

        {/* Body: Official Event Recognition Citation */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="rounded-[20px] bg-[#e7e8ea]/75 p-5 sm:p-6 space-y-3 border-l-4 border-[#FFD100]">
            <div className="flex items-center gap-2 text-xs font-medium text-[#121315]">
              <Award className="w-4 h-4 text-[#121315] shrink-0" aria-hidden="true" />
              <span>Official EElhanay Recognition Citation</span>
            </div>
            <p className="m-text text-[#121315] leading-relaxed">
              <strong className="font-medium">
                {EELHANAY_EVENT.name}: {EELHANAY_EVENT.tagline}
              </strong>{' '}
              {EELHANAY_EVENT.citationBody}
            </p>
            <p className="m-text-6 text-[#4d5158]">{EELHANAY_EVENT.givenLine}</p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 m-text-6">
            <div className="rounded-[16px] border border-[#cdd0d4] p-4 space-y-1">
              <dt className="text-[#4d5158] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#121315]" aria-hidden="true" />
                <span>Event dates &amp; venue</span>
              </dt>
              <dd className="text-[#121315] font-medium">
                {EELHANAY_EVENT.dates} · H-Court, MSU-General Santos
              </dd>
            </div>
            <div className="rounded-[16px] border border-[#cdd0d4] p-4 space-y-1">
              <dt className="text-[#4d5158] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#121315]" aria-hidden="true" />
                <span>Recognition venue</span>
              </dt>
              <dd className="text-[#121315] font-medium">
                December 3, 2026 · OSLA Grounds, MSU-General Santos
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#cdd0d4]">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyLink}
                className="m-btn cursor-pointer"
              >
                <span className="m-btn__label">
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Link copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy share link</span>
                    </>
                  )}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onFilterToTeam(team.id)
                  onClose()
                }}
                className="m-btn-2 m-btn-2--mist cursor-pointer"
              >
                <span className="m-btn-2__label">
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>View full squad</span>
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="m-link m-text-4 text-[#4d5158] hover:text-[#121315] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
