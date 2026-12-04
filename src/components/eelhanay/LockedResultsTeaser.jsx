import { Link } from 'react-router-dom'
import { Lock, ArrowUpRight, Trophy } from 'lucide-react'
import {
  EELHANAY_RESULTS_SUMMARY,
  EELHANAY_SCOREBOARD_EVENTS,
  EELHANAY_SCOREBOARD_META,
} from '../../data/eelhanayResults'
import { buildPortalAuthUrl } from '../../lib/portalApps'

export default function LockedResultsTeaser({
  nextPath = '/portal/eelhanay/results',
  onRequestUnlock,
}) {
  const signUpHref = buildPortalAuthUrl('/portal/signup', nextPath)
  const signInHref = buildPortalAuthUrl('/portal/signin', nextPath)

  return (
    <section
      aria-labelledby="eelhanay-locked-results-heading"
      className="selens-container py-10 sm:py-12 space-y-6"
    >
      <div className="m-panel-light m-shadow p-7 sm:p-10 border-l-4 border-[#FFD100] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#121315]">
            <Lock className="w-4 h-4 text-[#121315]" aria-hidden="true" />
            <span>
              {EELHANAY_RESULTS_SUMMARY.finalizedEvents} of {EELHANAY_RESULTS_SUMMARY.totalEvents} events finalized ({EELHANAY_SCOREBOARD_META.asOf})
            </span>
          </div>
          <h2 id="eelhanay-locked-results-heading" className="m-text-5 text-[#121315]">
            To fully view or unlock the scoreboard, kindly create an account.
          </h2>
          <p className="m-text-6 text-[#4d5158]">
            Sign up with your <strong className="font-medium text-[#121315]">@msugensan.edu.ph</strong> email or sign in to view overall team standings, per-event placements, and point totals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link to={signUpHref} className="m-btn">
            <span className="m-btn__label">
              <span>Create account</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>
          <Link to={signInHref} className="m-btn-2 m-btn-2--mist">
            <span className="m-btn-2__label">Sign in</span>
          </Link>
        </div>
      </div>

      {/* Event list preview only (no team scores or placements exposed to guests) */}
      <div className="m-panel-light p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="m-text-5 text-[#121315]">Events tracked on the scoreboard</h3>
            <p className="m-text-6 text-[#4d5158]">
              Select any event to sign in and unlock team placements.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#e7e8ea] text-[#121315] text-xs font-medium tabular-nums">
            {EELHANAY_RESULTS_SUMMARY.totalEvents} events
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {EELHANAY_SCOREBOARD_EVENTS.map((event) => (
            <button
              key={event.id}
              type="button"
              onClick={() => onRequestUnlock(`EElhanay Results: ${event.name}`)}
              className="text-left rounded-[14px] bg-[#e7e8ea]/55 hover:bg-[#e7e8ea] px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <div className="min-w-0">
                <p className="m-text-4 text-[#121315] truncate">{event.name}</p>
                <p className="text-xs text-[#4d5158]">
                  {event.isFinal ? 'Final result posted' : 'Pending'}
                </p>
              </div>
              {event.isFinal ? (
                <Trophy className="w-4 h-4 text-[#4d5158] shrink-0" aria-hidden="true" />
              ) : (
                <Lock className="w-4 h-4 text-[#4d5158] shrink-0" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
