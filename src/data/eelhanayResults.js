import { EELHANAY_TEAMS } from './eelhanay.js'

export const EELHANAY_SCORING_RULES = [
  { key: 'champion', label: 'Champion', shortLabel: 'Champion', major: 25, minor: 20 },
  { key: '1st', label: '1st Runner-Up', shortLabel: '1st', major: 15, minor: 13 },
  { key: '2nd', label: '2nd Runner-Up', shortLabel: '2nd', major: 10, minor: 8 },
  { key: '3rd', label: '3rd Runner-Up', shortLabel: '3rd', major: 8, minor: 5 },
  { key: 'non_participation', label: 'Non-participation', shortLabel: 'No entry', major: 0, minor: 0 },
]

export const EELHANAY_RANKING_STATUSES = [
  { code: 'FINAL', label: 'Final', description: 'Verified and locked event result.' },
  { code: 'INTERIM', label: 'Interim', description: 'Provisional tally pending review.' },
  { code: 'PARTIAL', label: 'Partial', description: 'Ongoing tally with remaining heats or rounds.' },
]

export const EELHANAY_SCOREBOARD_META = {
  title: 'Master Scoreboard',
  subtitle: 'Society of Electrical Engineering Students',
  eventLabel: 'EELHANAY 2026',
  asOf: 'As of 9:41 PM, December 01, 2026',
}

// Team column order matching the official Master Scoreboard sheet
export const SCOREBOARD_TEAM_IDS = [
  'bela-rodchael',
  'jeo-ivan',
  'raheel-justine',
  'gehlee-jay',
]

export const SCOREBOARD_TEAMS = SCOREBOARD_TEAM_IDS.map((id) =>
  EELHANAY_TEAMS.find((team) => team.id === id)
).filter(Boolean)

/**
 * Official event rows from the EElhanay 2026 Master Scoreboard.
 * Scores are keyed by team id. Event tier ('major' | 'minor' | 'pending')
 * follows the official point scale (Major: 25/15/10/8, Minor: 20/13/8/5).
 */
const RAW_SCOREBOARD_EVENTS = [
  {
    id: 'fun-run',
    name: 'Fun Run',
    category: 'Recreational Event',
    tier: 'major',
    status: 'FINAL',
    scores: {
      'bela-rodchael': 15,
      'jeo-ivan': 8,
      'raheel-justine': 25,
      'gehlee-jay': 10,
    },
  },
  {
    id: 'blind-big-vball',
    name: 'Blind Big Vball',
    category: 'Recreational Event',
    tier: 'major',
    status: 'FINAL',
    scores: {
      'bela-rodchael': 10,
      'jeo-ivan': 8,
      'raheel-justine': 25,
      'gehlee-jay': 15,
    },
  },
  {
    id: 'reverse-sack-race',
    name: 'Reverse Sack Race',
    category: 'Recreational Event',
    tier: 'major',
    status: 'FINAL',
    scores: {
      'bela-rodchael': 10,
      'jeo-ivan': 25,
      'raheel-justine': 8,
      'gehlee-jay': 15,
    },
  },
  {
    id: 'pinoy-henyo',
    name: 'Pinoy Henyo',
    category: 'Recreational Event',
    tier: 'major',
    status: 'FINAL',
    scores: {
      'bela-rodchael': 15,
      'jeo-ivan': 15,
      'raheel-justine': 25,
      'gehlee-jay': 10,
    },
  },
  {
    id: 'chinese-garter',
    name: 'Chinese Garter',
    category: 'Recreational Event',
    tier: 'minor',
    status: 'FINAL',
    scores: {
      'bela-rodchael': 5,
      'jeo-ivan': 8,
      'raheel-justine': 13,
      'gehlee-jay': 20,
    },
  },
  {
    id: 'bahay-kubo',
    name: 'Bahay Kubo',
    category: 'Recreational Event',
    tier: 'pending',
    status: 'PENDING',
    scores: {
      'bela-rodchael': 0,
      'jeo-ivan': 0,
      'raheel-justine': 0,
      'gehlee-jay': 0,
    },
  },
  {
    id: 'meter-meter',
    name: 'Meter-Meter',
    category: 'Recreational Event',
    tier: 'pending',
    status: 'PENDING',
    scores: {
      'bela-rodchael': 0,
      'jeo-ivan': 0,
      'raheel-justine': 0,
      'gehlee-jay': 0,
    },
  },
  {
    id: 'pinata',
    name: 'Pinata',
    category: 'Recreational Event',
    tier: 'minor',
    status: 'FINAL',
    scores: {
      'bela-rodchael': 20,
      'jeo-ivan': 8,
      'raheel-justine': 5,
      'gehlee-jay': 13,
    },
  },
  {
    id: 'dancing-ball',
    name: 'Dancing Ball',
    category: 'Recreational Event',
    tier: 'minor',
    status: 'FINAL',
    scores: {
      'bela-rodchael': 13,
      'jeo-ivan': 20,
      'raheel-justine': 5,
      'gehlee-jay': 8,
    },
  },
  {
    id: 'dr-quack-quack',
    name: 'Dr. Quack-quack',
    category: 'Recreational Event',
    tier: 'pending',
    status: 'PENDING',
    scores: {
      'bela-rodchael': 0,
      'jeo-ivan': 0,
      'raheel-justine': 0,
      'gehlee-jay': 0,
    },
  },
  {
    id: 'longest-line',
    name: 'Longest Line',
    category: 'Recreational Event',
    tier: 'minor',
    status: 'FINAL',
    scores: {
      'bela-rodchael': 20,
      'jeo-ivan': 5,
      'raheel-justine': 13,
      'gehlee-jay': 8,
    },
  },
]

export function getPlacementFromPoints(points, tier, status) {
  if (status === 'PENDING' || tier === 'pending') {
    return { key: 'pending', label: 'Pending', shortLabel: 'Pending', rankOrder: 99 }
  }
  if (!points || points <= 0) {
    return { key: 'non_participation', label: 'Non-participation', shortLabel: 'No entry', rankOrder: 5 }
  }

  const ruleIndex = EELHANAY_SCORING_RULES.findIndex((rule) =>
    tier === 'major' ? rule.major === points : rule.minor === points
  )

  if (ruleIndex !== -1) {
    const rule = EELHANAY_SCORING_RULES[ruleIndex]
    return {
      key: rule.key,
      label: rule.label,
      shortLabel: rule.shortLabel,
      rankOrder: ruleIndex + 1,
    }
  }

  return { key: 'scored', label: `${points} pts`, shortLabel: `${points} pts`, rankOrder: 6 }
}

export const EELHANAY_SCOREBOARD_EVENTS = RAW_SCOREBOARD_EVENTS.map((event) => {
  const entries = SCOREBOARD_TEAMS.map((team) => {
    const points = Number(event.scores[team.id]) || 0
    const placement = getPlacementFromPoints(points, event.tier, event.status)
    return {
      teamId: team.id,
      teamName: team.name,
      teamDisplayName: team.displayName,
      teamPersona: team.persona,
      teamLeader: team.leader,
      teamPortrayalLabel: team.portrayalLabel,
      teamColorName: team.colorName,
      teamAccent: team.accent,
      teamBadgeClass: team.badgeClass,
      points,
      placement,
    }
  })

  // Detect ties within finalized/scored events
  const countByPoints = new Map()
  entries.forEach((entry) => {
    if (entry.points > 0) {
      countByPoints.set(entry.points, (countByPoints.get(entry.points) || 0) + 1)
    }
  })

  const enrichedEntries = entries.map((entry) => ({
    ...entry,
    isTied: entry.points > 0 && (countByPoints.get(entry.points) || 0) > 1,
  }))

  const rankedEntries = [...enrichedEntries].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points
    return a.placement.rankOrder - b.placement.rankOrder
  })

  const byTeamId = Object.fromEntries(enrichedEntries.map((entry) => [entry.teamId, entry]))

  return {
    ...event,
    isFinal: event.status === 'FINAL',
    isPending: event.status === 'PENDING',
    entries: enrichedEntries,
    rankedEntries,
    byTeamId,
    champions: rankedEntries.filter((entry) => entry.placement.key === 'champion'),
  }
})

export const EELHANAY_TEAM_STANDINGS = (() => {
  const rawTotals = SCOREBOARD_TEAMS.map((team) => {
    let totalPoints = 0
    const counts = {
      champion: 0,
      '1st': 0,
      '2nd': 0,
      '3rd': 0,
      non_participation: 0,
    }

    const eventPlacements = EELHANAY_SCOREBOARD_EVENTS.map((event) => {
      const entry = event.byTeamId[team.id]
      totalPoints += entry.points
      if (event.isFinal && entry.placement.key in counts) {
        counts[entry.placement.key] += 1
      }
      return {
        eventId: event.id,
        eventName: event.name,
        category: event.category,
        tier: event.tier,
        status: event.status,
        points: entry.points,
        placement: entry.placement,
        isTied: entry.isTied,
      }
    })

    return {
      teamId: team.id,
      teamName: team.name,
      teamDisplayName: team.displayName,
      persona: team.persona,
      leader: team.leader,
      portrayalLabel: team.portrayalLabel,
      colorName: team.colorName,
      accent: team.accent,
      badgeClass: team.badgeClass,
      memberCount: team.memberCount,
      totalPoints,
      counts,
      eventPlacements,
    }
  })

  const sorted = [...rawTotals].sort((a, b) => {
    if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints
    if (b.counts.champion !== a.counts.champion) return b.counts.champion - a.counts.champion
    return a.teamName.localeCompare(b.teamName)
  })

  const leaderPoints = sorted[0]?.totalPoints || 0

  let currentRank = 0
  let previousPoints = null
  return sorted.map((team, index) => {
    if (previousPoints === null || team.totalPoints !== previousPoints) {
      currentRank = index + 1
      previousPoints = team.totalPoints
    }
    return {
      ...team,
      rank: currentRank,
      pointsBehindLeader: leaderPoints - team.totalPoints,
    }
  })
})()

export const EELHANAY_STANDINGS_BY_TEAM_ID = Object.fromEntries(
  EELHANAY_TEAM_STANDINGS.map((standing) => [standing.teamId, standing])
)

export const EELHANAY_RESULTS_SUMMARY = {
  totalEvents: EELHANAY_SCOREBOARD_EVENTS.length,
  finalizedEvents: EELHANAY_SCOREBOARD_EVENTS.filter((e) => e.isFinal).length,
  pendingEvents: EELHANAY_SCOREBOARD_EVENTS.filter((e) => e.isPending).length,
  majorEvents: EELHANAY_SCOREBOARD_EVENTS.filter((e) => e.tier === 'major').length,
  minorEvents: EELHANAY_SCOREBOARD_EVENTS.filter((e) => e.tier === 'minor').length,
}

export function formatOrdinalRank(rank) {
  if (rank === 1) return '1st'
  if (rank === 2) return '2nd'
  if (rank === 3) return '3rd'
  return `${rank}th`
}
