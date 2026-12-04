import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Calendar, Clock, Trophy, Users } from 'lucide-react'
import { useAuth } from '../context/useAuth'
import {
  EELHANAY_EVENT,
  EELHANAY_TEAMS,
  findRosterMatchesForProfile,
} from '../data/eelhanay'
import {
  EELHANAY_RESULTS_SUMMARY,
  EELHANAY_SCOREBOARD_META,
} from '../data/eelhanayResults'
import ResultsStandings from '../components/eelhanay/ResultsStandings'
import EventPlacementsBoard from '../components/eelhanay/EventPlacementsBoard'
import ScoringReference from '../components/eelhanay/ScoringReference'
import LockedResultsTeaser from '../components/eelhanay/LockedResultsTeaser'
import AccountRequiredModal from '../components/AccountRequiredModal'

const VALID_TEAM_IDS = new Set(EELHANAY_TEAMS.map((t) => t.id))
const LEGACY_TEAM_ID_ALIASES = {
  'bela-xeah': 'bela-rodchael',
}
const VALID_FILTERS = new Set(['all', 'final', 'pending', 'major', 'minor'])

export default function EelhanayResults() {
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const { user, profile, loading: authLoading } = useAuth()

  const rawTeam = searchParams.get('team')
  const normalizedTeam = LEGACY_TEAM_ID_ALIASES[rawTeam] || rawTeam
  const selectedTeamId =
    normalizedTeam && VALID_TEAM_IDS.has(normalizedTeam) ? normalizedTeam : 'all'

  const rawFilter = searchParams.get('filter')
  const eventFilter = rawFilter && VALID_FILTERS.has(rawFilter) ? rawFilter : 'all'

  const [dismissedGate, setDismissedGate] = useState(false)
  const [gateContext, setGateContext] = useState(null)

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'EElhanay Results | SELENS Hub'
    return () => {
      document.title = prevTitle
    }
  }, [])

  const portalMatches = useMemo(() => {
    if (!user) return []
    return findRosterMatchesForProfile(profile, user)
  }, [profile, user])

  const userTeamIds = useMemo(
    () => new Set(portalMatches.map((m) => m.teamId)),
    [portalMatches]
  )

  const fromPortal = location.pathname.startsWith('/portal') || Boolean(user)
  const baseEelhanayPath = location.pathname.startsWith('/projects/')
    ? '/projects/eelhanay'
    : location.pathname.startsWith('/eelhanay')
      ? '/eelhanay'
      : '/portal/eelhanay'

  const isLocked = !authLoading && !user
  const isGateModalOpen = isLocked && (!dismissedGate || gateContext !== null)
  const currentReturnPath = `${location.pathname}${location.search}`

  const updateParams = (mutate) => {
    const next = new URLSearchParams(searchParams)
    mutate(next)
    setSearchParams(next, { replace: true })
  }

  const handleTeamChange = (teamId) => {
    updateParams((next) => {
      if (!teamId || teamId === 'all') {
        next.delete('team')
      } else {
        next.set('team', teamId)
      }
    })
  }

  const handleFilterChange = (filterId) => {
    updateParams((next) => {
      if (!filterId || filterId === 'all') {
        next.delete('filter')
      } else {
        next.set('filter', filterId)
      }
    })
  }

  const handleRequestUnlock = (label = 'EElhanay Results') => {
    setGateContext(label)
  }

  const handleCloseGateModal = () => {
    setDismissedGate(true)
    setGateContext(null)
  }

  if (authLoading) {
    return (
      <div id="main-content" className="selens-paper-page flex min-h-[70vh] items-center justify-center pt-24">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#cdd0d4] border-t-[#121315]" />
          <p className="m-text-6 text-[#4d5158]">Loading EElhanay results...</p>
        </div>
      </div>
    )
  }

  const crumbs = fromPortal
    ? [
        { label: 'Home', href: '/' },
        { label: 'Student Portal', href: '/portal' },
        { label: EELHANAY_EVENT.name, href: baseEelhanayPath },
        { label: 'Results' },
      ]
    : [
        { label: 'Home', href: '/' },
        { label: 'Projects', href: '/projects' },
        { label: EELHANAY_EVENT.name, href: baseEelhanayPath },
        { label: 'Results' },
      ]

  return (
    <div id="main-content" className="selens-paper-page min-h-screen">
      {/* Header Banner */}
      <section className="selens-page-header" aria-labelledby="eelhanay-results-title">
        <div className="selens-container">
          <div className="selens-page-header-inner hush-dark-scope space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
              <div className="lg:col-span-7 space-y-4 min-w-0">
                <nav
                  aria-label="Breadcrumb"
                  className="m-text-6 selens-page-header-crumb flex flex-wrap items-center gap-2"
                >
                  {crumbs.map((crumb, index) => (
                    <span
                      key={`${crumb.label}-${index}`}
                      className="inline-flex items-center gap-2 min-w-0"
                    >
                      {index > 0 && <span aria-hidden="true">/</span>}
                      {crumb.href ? (
                        <Link to={crumb.href} className="m-link text-white/80 hover:text-white">
                          {crumb.label}
                        </Link>
                      ) : (
                        <span className="truncate text-white">{crumb.label}</span>
                      )}
                    </span>
                  ))}
                </nav>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD100] text-[#121315] text-xs font-medium">
                    <Trophy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{EELHANAY_SCOREBOARD_META.title}</span>
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-medium">
                    {EELHANAY_SCOREBOARD_META.asOf}
                  </span>
                </div>

                <h1
                  id="eelhanay-results-title"
                  className="m-text-2 text-white break-words [overflow-wrap:anywhere]"
                >
                  EElhanay Results<span className="text-[#FFD100]">.</span>
                </h1>

                <p className="m-text-5 text-white/90 max-w-2xl font-normal">
                  Team placements and standings across EElhanay 2026 events.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link to={baseEelhanayPath} className="m-btn-2 m-btn-2--dark">
                    <span className="m-btn-2__label">
                      <Users className="w-4 h-4" aria-hidden="true" />
                      <span>Overview &amp; Rosters</span>
                    </span>
                  </Link>
                  <Link
                    to={fromPortal ? '/portal' : '/projects'}
                    className="selens-btn-secondary"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{fromPortal ? 'Back to Student Portal' : 'All projects'}</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <dl className="rounded-[20px] bg-white/[0.06] border border-white/12 p-5 sm:p-6 divide-y divide-white/12 m-text-6">
                  <div className="pb-3.5 flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-[#a2a7ae]">Last tally update</dt>
                      <dd className="text-white font-medium mt-0.5">
                        {EELHANAY_SCOREBOARD_META.asOf}
                      </dd>
                    </div>
                  </div>
                  <div className="py-3.5 flex items-start gap-3">
                    <Trophy className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-[#a2a7ae]">Events finalized</dt>
                      <dd className="text-white font-medium mt-0.5 tabular-nums">
                        {EELHANAY_RESULTS_SUMMARY.finalizedEvents} of {EELHANAY_RESULTS_SUMMARY.totalEvents} events ({EELHANAY_RESULTS_SUMMARY.pendingEvents} pending)
                      </dd>
                    </div>
                  </div>
                  <div className="pt-3.5 flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-[#a2a7ae]">Scoring tiers</dt>
                      <dd className="text-white font-medium mt-0.5 tabular-nums">
                        Major (25 / 15 / 10 / 8) and Minor (20 / 13 / 8 / 5)
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isLocked ? (
        <LockedResultsTeaser
          nextPath={currentReturnPath}
          onRequestUnlock={handleRequestUnlock}
        />
      ) : (
        <>
          <ResultsStandings
            selectedTeamId={selectedTeamId}
            onSelectTeam={handleTeamChange}
            userTeamIds={userTeamIds}
          />
          <EventPlacementsBoard
            eventFilter={eventFilter}
            onEventFilterChange={handleFilterChange}
            selectedTeamId={selectedTeamId}
            onTeamChange={handleTeamChange}
            userTeamIds={userTeamIds}
          />
        </>
      )}

      <ScoringReference />

      <AccountRequiredModal
        isOpen={isGateModalOpen}
        projectName={gateContext || 'EElhanay Results'}
        nextPath={currentReturnPath}
        onClose={handleCloseGateModal}
      />
    </div>
  )
}
