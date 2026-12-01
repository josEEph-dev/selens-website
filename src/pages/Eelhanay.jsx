import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import {
  ALL_EELHANAY_MEMBERS,
  EELHANAY_TEAMS,
  findRosterMatchesForProfile,
} from '../data/eelhanay'
import EelhanayHero from '../components/eelhanay/EelhanayHero'
import PersonalTeamBanner from '../components/eelhanay/PersonalTeamBanner'
import EventOverviewSection from '../components/eelhanay/EventOverviewSection'
import TeamRosterExplorer from '../components/eelhanay/TeamRosterExplorer'
import MemberRecognitionModal from '../components/eelhanay/MemberRecognitionModal'

const VALID_TEAM_IDS = new Set(EELHANAY_TEAMS.map((t) => t.id))
const LEGACY_TEAM_ID_ALIASES = {
  'bela-xeah': 'bela-rodchael',
}

export default function Eelhanay() {
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const { user, profile } = useAuth()
  const searchInputRef = useRef(null)

  const rawInitialTeam = searchParams.get('team')
  const initialTeam = LEGACY_TEAM_ID_ALIASES[rawInitialTeam] || rawInitialTeam
  const selectedTeamId =
    initialTeam && VALID_TEAM_IDS.has(initialTeam) ? initialTeam : 'all'

  const memberParam = searchParams.get('member')
  const selectedMember = useMemo(
    () =>
      memberParam
        ? ALL_EELHANAY_MEMBERS.find((m) => m.id === memberParam) || null
        : null,
    [memberParam]
  )

  const [query, setQuery] = useState('')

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

  const fromPortal =
    location.pathname.startsWith('/portal') || Boolean(user)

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

  const handleJumpToSearch = () => {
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

  return (
    <div id="main-content" className="selens-paper-page min-h-screen">
      <EelhanayHero
        fromPortal={fromPortal}
        onJumpToSearch={handleJumpToSearch}
      />

      <PersonalTeamBanner
        matches={portalMatches}
        onSelectTeam={handleJumpToTeam}
        onOpenMemberCard={handleOpenMemberCard}
      />

      <EventOverviewSection
        highlightedMember={selectedMember || portalMatches[0] || null}
        onOpenMemberCard={handleOpenMemberCard}
      />

      <TeamRosterExplorer
        searchInputRef={searchInputRef}
        query={query}
        onQueryChange={setQuery}
        selectedTeamId={selectedTeamId}
        onTeamChange={handleTeamChange}
        onSelectMember={handleOpenMemberCard}
        matchedMemberIds={matchedMemberIds}
      />

      <MemberRecognitionModal
        member={selectedMember}
        onClose={handleCloseMemberCard}
        onFilterToTeam={handleJumpToTeam}
      />
    </div>
  )
}
