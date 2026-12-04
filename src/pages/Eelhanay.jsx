import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import {
  ALL_EELHANAY_MEMBERS,
  EELHANAY_EVENT,
  EELHANAY_TEAMS,
  findRosterMatchesForProfile,
} from '../data/eelhanay'
import EelhanayHero from '../components/eelhanay/EelhanayHero'
import PersonalTeamBanner from '../components/eelhanay/PersonalTeamBanner'
import EventOverviewSection from '../components/eelhanay/EventOverviewSection'
import TeamRosterExplorer from '../components/eelhanay/TeamRosterExplorer'
import LockedRosterTeaser from '../components/eelhanay/LockedRosterTeaser'
import MemberRecognitionModal from '../components/eelhanay/MemberRecognitionModal'
import AccountRequiredModal from '../components/AccountRequiredModal'

const VALID_TEAM_IDS = new Set(EELHANAY_TEAMS.map((t) => t.id))
const LEGACY_TEAM_ID_ALIASES = {
  'bela-xeah': 'bela-rodchael',
}

export default function Eelhanay() {
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const { user, profile, loading: authLoading } = useAuth()
  const searchInputRef = useRef(null)

  const rawInitialTeam = searchParams.get('team')
  const initialTeam = LEGACY_TEAM_ID_ALIASES[rawInitialTeam] || rawInitialTeam
  const selectedTeamId =
    initialTeam && VALID_TEAM_IDS.has(initialTeam) ? initialTeam : 'all'

  const memberParam = searchParams.get('member')
  const selectedMember = useMemo(
    () =>
      user && memberParam
        ? ALL_EELHANAY_MEMBERS.find((m) => m.id === memberParam) || null
        : null,
    [user, memberParam]
  )

  const [query, setQuery] = useState('')
  const [dismissedGate, setDismissedGate] = useState(false)
  const [gateContext, setGateContext] = useState(null)

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'EElhanay | SELENS Hub'
    return () => {
      document.title = prevTitle
    }
  }, [])

  const portalMatches = useMemo(() => {
    if (!user) return []
    return findRosterMatchesForProfile(profile, user)
  }, [profile, user])

  const matchedMemberIds = useMemo(
    () => new Set(portalMatches.map((m) => m.id)),
    [portalMatches]
  )

  const isLocked = !authLoading && !user
  const isGateModalOpen = isLocked && (!dismissedGate || gateContext !== null)
  const currentReturnPath = `${location.pathname}${location.search}`

  const fromPortal =
    location.pathname.startsWith('/portal') || Boolean(user)
  const resultsPath = location.pathname.startsWith('/projects/')
    ? '/projects/eelhanay/results'
    : location.pathname.startsWith('/eelhanay')
      ? '/eelhanay/results'
      : '/portal/eelhanay/results'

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

  const handleOpenMemberCard = (member) => {
    if (!member) return
    updateParams((next) => {
      next.set('member', member.id)
    })
  }

  const handleCloseMemberCard = () => {
    updateParams((next) => {
      next.delete('member')
    })
  }

  const handleRequestUnlock = (label = EELHANAY_EVENT.name) => {
    setGateContext(label)
  }

  const handleCloseGateModal = () => {
    setDismissedGate(true)
    setGateContext(null)
  }

  const handleJumpToSearch = () => {
    if (isLocked) {
      handleRequestUnlock(EELHANAY_EVENT.name)
      return
    }
    const el = document.getElementById('team-rosters')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    window.setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true })
    }, 250)
  }

  const handleJumpToTeam = (teamId) => {
    handleTeamChange(teamId)
    const el = document.getElementById('team-rosters')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  if (authLoading) {
    return (
      <div id="main-content" className="selens-paper-page flex min-h-[70vh] items-center justify-center pt-24">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#cdd0d4] border-t-[#121315]" />
          <p className="m-text-6 text-[#4d5158]">Loading EElhanay...</p>
        </div>
      </div>
    )
  }

  return (
    <div id="main-content" className="selens-paper-page min-h-screen">
      <EelhanayHero
        fromPortal={fromPortal}
        isLocked={isLocked}
        resultsPath={resultsPath}
        onJumpToSearch={handleJumpToSearch}
      />

      {user && (
        <PersonalTeamBanner
          matches={portalMatches}
          onSelectTeam={handleJumpToTeam}
          onOpenMemberCard={handleOpenMemberCard}
        />
      )}

      <EventOverviewSection
        highlightedMember={user ? selectedMember || portalMatches[0] || null : null}
        onOpenMemberCard={handleOpenMemberCard}
        isLocked={isLocked}
        onRequestUnlock={() => handleRequestUnlock(EELHANAY_EVENT.name)}
      />

      {isLocked ? (
        <LockedRosterTeaser
          nextPath={currentReturnPath}
          onRequestUnlock={handleRequestUnlock}
        />
      ) : (
        <TeamRosterExplorer
          searchInputRef={searchInputRef}
          query={query}
          onQueryChange={setQuery}
          selectedTeamId={selectedTeamId}
          onTeamChange={handleTeamChange}
          onSelectMember={handleOpenMemberCard}
          matchedMemberIds={matchedMemberIds}
        />
      )}

      {user && (
        <MemberRecognitionModal
          member={selectedMember}
          onClose={handleCloseMemberCard}
          onFilterToTeam={handleJumpToTeam}
        />
      )}

      <AccountRequiredModal
        isOpen={isGateModalOpen}
        projectName={gateContext || EELHANAY_EVENT.name}
        nextPath={currentReturnPath}
        onClose={handleCloseGateModal}
      />
    </div>
  )
}
