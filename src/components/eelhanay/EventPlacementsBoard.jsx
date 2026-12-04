import { useMemo } from 'react'
import { Trophy, Clock } from 'lucide-react'
import {
  EELHANAY_RESULTS_SUMMARY,
  EELHANAY_SCOREBOARD_EVENTS,
  EELHANAY_STANDINGS_BY_TEAM_ID,
  SCOREBOARD_TEAMS,
  formatOrdinalRank,
} from '../../data/eelhanayResults'

const EVENT_FILTERS = [
  { id: 'all', label: 'All events', count: EELHANAY_RESULTS_SUMMARY.totalEvents },
  { id: 'final', label: 'Final', count: EELHANAY_RESULTS_SUMMARY.finalizedEvents },
  { id: 'pending', label: 'Pending', count: EELHANAY_RESULTS_SUMMARY.pendingEvents },
  { id: 'major', label: 'Major', count: EELHANAY_RESULTS_SUMMARY.majorEvents },
  { id: 'minor', label: 'Minor', count: EELHANAY_RESULTS_SUMMARY.minorEvents },
]

function getStatusPillClass(status) {
  if (status === 'FINAL') return 'bg-[#121315] text-[#FFD100]'
  if (status === 'INTERIM') return 'bg-[#FFD100] text-[#121315]'
  return 'bg-[#e7e8ea] text-[#4d5158]'
}

function formatStatusLabel(status) {
  if (status === 'FINAL') return 'Final'
  if (status === 'INTERIM') return 'Interim'
  if (status === 'PARTIAL') return 'Partial'
  return 'Pending'
}

function formatTierLabel(tier) {
  if (tier === 'major') return 'Major'
  if (tier === 'minor') return 'Minor'
  return 'TBD'
}

function PlacementCell({ entry, isPending }) {
  if (isPending) {
    return <span className="m-text-6 text-[#4d5158]">Pending</span>
  }

  const isChampion = entry.placement.key === 'champion'
  const label = entry.isTied
    ? `${entry.placement.shortLabel} (tie)`
    : entry.placement.shortLabel

  return (
    <div
      className={`inline-flex flex-col items-start rounded-[12px] px-3 py-1.5 min-w-[96px] ${
        isChampion ? 'bg-[#FFD100]/25 text-[#121315]' : 'bg-[#e7e8ea]/55 text-[#121315]'
      }`}
    >
      <span className="text-xs font-medium inline-flex items-center gap-1">
        {isChampion && <Trophy className="w-3 h-3 shrink-0" aria-hidden="true" />}
        <span>{label}</span>
      </span>
      <span className="text-xs text-[#4d5158] tabular-nums">{entry.points} pts</span>
    </div>
  )
}

export default function EventPlacementsBoard({
  eventFilter,
  onEventFilterChange,
  selectedTeamId,
  onTeamChange,
  userTeamIds = new Set(),
}) {
  const filteredEvents = useMemo(() => {
    return EELHANAY_SCOREBOARD_EVENTS.filter((event) => {
      if (eventFilter === 'final') return event.isFinal
      if (eventFilter === 'pending') return event.isPending
      if (eventFilter === 'major') return event.tier === 'major'
      if (eventFilter === 'minor') return event.tier === 'minor'
      return true
    })
  }, [eventFilter])

  const focusedStanding =
    selectedTeamId !== 'all' ? EELHANAY_STANDINGS_BY_TEAM_ID[selectedTeamId] || null : null

  return (
    <section
      id="event-placements"
      aria-labelledby="eelhanay-placements-heading"
      className="selens-container py-10 sm:py-12 space-y-6 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h2 id="eelhanay-placements-heading" className="m-text-3 text-[#121315]">
            Event placements.
          </h2>
          <p className="m-text text-[#4d5158]">
            Placement and points per recreational event for each team.
          </p>
        </div>
        <p className="m-text-6 text-[#4d5158] tabular-nums" role="status" aria-live="polite">
          Showing <strong className="font-medium text-[#121315]">{filteredEvents.length}</strong> of{' '}
          {EELHANAY_RESULTS_SUMMARY.totalEvents} events
        </p>
      </div>

      {/* Filters */}
      <div className="m-surface space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 space-y-1.5">
            <span className="m-field__label block">Filter by event status or tier</span>
            <div className="selens-chip-row" role="group" aria-label="Filter events">
              {EVENT_FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={eventFilter === filter.id}
                  onClick={() => onEventFilterChange(filter.id)}
                  className="selens-chip !border !border-[#cdd0d4]"
                >
                  <span>{filter.label}</span>
                  <span className="ml-1.5 opacity-75 tabular-nums">({filter.count})</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-1.5">
            <span className="m-field__label block">Focus on a team</span>
            <div className="selens-chip-row" role="group" aria-label="Filter scoreboard by team">
              <button
                type="button"
                aria-pressed={selectedTeamId === 'all'}
                onClick={() => onTeamChange('all')}
                className="selens-chip !border !border-[#cdd0d4]"
              >
                All teams
              </button>
              {SCOREBOARD_TEAMS.map((team) => {
                const isActive = selectedTeamId === team.id
                return (
                  <button
                    key={team.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onTeamChange(team.id)}
                    className="selens-chip !border !border-[#cdd0d4] gap-2"
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                        isActive ? 'ring-1 ring-white/80' : 'ring-1 ring-black/15'
                      }`}
                      style={{ backgroundColor: team.accent }}
                      aria-hidden="true"
                    />
                    <span>{team.displayName}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Focused Single-Team View */}
      {focusedStanding ? (
        <div
          style={{ borderTopColor: focusedStanding.accent }}
          className="m-panel-light overflow-hidden border-t-4"
        >
          <header className="px-5 sm:px-8 py-5 border-b border-[#cdd0d4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${focusedStanding.badgeClass}`}>
                  {focusedStanding.colorName} team
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#e7e8ea] text-[#121315] text-xs font-medium tabular-nums">
                  Overall {formatOrdinalRank(focusedStanding.rank)}
                </span>
                {userTeamIds.has(focusedStanding.teamId) && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#121315] text-[#FFD100] text-xs font-medium">
                    Your team
                  </span>
                )}
              </div>
              <h3 className="m-text-5 text-[#121315]">{focusedStanding.teamName}</h3>
              <p className="m-text-6 text-[#4d5158]">Led by {focusedStanding.portrayalLabel}</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-left sm:text-right">
                <p className="text-xs text-[#4d5158]">Overall points</p>
                <p className="m-text-5 text-[#121315] tabular-nums">{focusedStanding.totalPoints} pts</p>
              </div>
              <button
                type="button"
                onClick={() => onTeamChange('all')}
                className="m-btn-2 m-btn-2--mist cursor-pointer"
              >
                <span className="m-btn-2__label">Compare all teams</span>
              </button>
            </div>
          </header>

          <ul role="list" className="divide-y divide-[#cdd0d4]">
            {filteredEvents.map((event) => {
              const entry = event.byTeamId[focusedStanding.teamId]
              return (
                <li
                  key={event.id}
                  className="px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="m-text font-medium text-[#121315]">{event.name}</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#e7e8ea] text-[#4d5158] text-xs font-medium">
                        {formatTierLabel(event.tier)}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusPillClass(event.status)}`}
                      >
                        {formatStatusLabel(event.status)}
                      </span>
                    </div>
                    <p className="text-xs text-[#4d5158]">{event.category}</p>
                  </div>

                  <div className="shrink-0">
                    <PlacementCell entry={entry} isPending={event.isPending} />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      ) : (
        <>
          {/* Desktop Master Scoreboard Matrix */}
          <div className="hidden lg:block m-panel-light overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#cdd0d4] bg-[#e7e8ea]/55 text-xs font-medium text-[#4d5158]">
                    <th scope="col" className="px-6 py-4">Event</th>
                    <th scope="col" className="px-4 py-4">Tier</th>
                    <th scope="col" className="px-4 py-4">Status</th>
                    {SCOREBOARD_TEAMS.map((team) => {
                      const isUserTeam = userTeamIds.has(team.id)
                      return (
                        <th
                          key={team.id}
                          scope="col"
                          className={`px-4 py-4 ${isUserTeam ? 'bg-[#FFD100]/15' : ''}`}
                        >
                          <div className="flex items-center gap-2 text-[#121315]">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-black/15"
                              style={{ backgroundColor: team.accent }}
                              aria-hidden="true"
                            />
                            <span>{team.persona.toUpperCase()}</span>
                            <span className="text-[11px] font-normal text-[#4d5158]">
                              ({team.colorName})
                            </span>
                          </div>
                        </th>
                      )
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#cdd0d4]">
                  {filteredEvents.map((event) => (
                    <tr key={event.id} className="hover:bg-[#e7e8ea]/25 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-[#121315]">{event.name}</div>
                        <div className="text-xs text-[#4d5158]">{event.category}</div>
                      </td>
                      <td className="px-4 py-4">
                        <span className="px-2.5 py-1 rounded-full bg-[#e7e8ea] text-[#121315] text-xs font-medium">
                          {formatTierLabel(event.tier)}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusPillClass(event.status)}`}
                        >
                          {formatStatusLabel(event.status)}
                        </span>
                      </td>
                      {SCOREBOARD_TEAMS.map((team) => {
                        const entry = event.byTeamId[team.id]
                        const isUserTeam = userTeamIds.has(team.id)
                        return (
                          <td
                            key={team.id}
                            className={`px-4 py-3.5 ${isUserTeam ? 'bg-[#FFD100]/10' : ''}`}
                          >
                            <PlacementCell entry={entry} isPending={event.isPending} />
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-[#121315] bg-[#121315] text-white">
                  <tr>
                    <th scope="row" colSpan={3} className="px-6 py-4 text-sm font-medium text-white">
                      Overall points
                    </th>
                    {SCOREBOARD_TEAMS.map((team) => {
                      const standing = EELHANAY_STANDINGS_BY_TEAM_ID[team.id]
                      return (
                        <td key={team.id} className="px-4 py-4 m-text-5 tabular-nums text-white">
                          {standing.totalPoints}
                        </td>
                      )
                    })}
                  </tr>
                  <tr className="border-t border-white/14">
                    <th scope="row" colSpan={3} className="px-6 py-3.5 text-sm font-medium text-[#a2a7ae]">
                      Overall rank
                    </th>
                    {SCOREBOARD_TEAMS.map((team) => {
                      const standing = EELHANAY_STANDINGS_BY_TEAM_ID[team.id]
                      return (
                        <td key={team.id} className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums ${
                              standing.rank === 1
                                ? 'bg-[#FFD100] text-[#121315]'
                                : 'bg-white/12 text-white'
                            }`}
                          >
                            {formatOrdinalRank(standing.rank)}
                          </span>
                        </td>
                      )
                    })}
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Mobile & Tablet Stacked Event Placement Cards */}
          <div className="lg:hidden space-y-3.5">
            {filteredEvents.map((event) => (
              <article key={event.id} className="m-panel-light p-5 space-y-4">
                <header className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#cdd0d4]">
                  <div>
                    <h3 className="m-text-5 text-[#121315]">{event.name}</h3>
                    <p className="text-xs text-[#4d5158] mt-0.5">{event.category}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#e7e8ea] text-[#121315] text-xs font-medium">
                      {formatTierLabel(event.tier)}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusPillClass(event.status)}`}
                    >
                      {formatStatusLabel(event.status)}
                    </span>
                  </div>
                </header>

                {event.isPending ? (
                  <div className="flex items-center gap-2 text-xs text-[#4d5158] py-1">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>No scores posted yet for this event.</span>
                  </div>
                ) : (
                  <ol className="space-y-2">
                    {event.rankedEntries.map((entry) => {
                      const isChampion = entry.placement.key === 'champion'
                      const placementLabel = entry.isTied
                        ? `${entry.placement.shortLabel} (tie)`
                        : entry.placement.shortLabel
                      return (
                        <li
                          key={entry.teamId}
                          className={`rounded-[14px] px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                            isChampion ? 'bg-[#FFD100]/22' : 'bg-[#e7e8ea]/55'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0 ring-1 ring-black/15"
                              style={{ backgroundColor: entry.teamAccent }}
                              aria-hidden="true"
                            />
                            <span className="m-text-4 text-[#121315] truncate">
                              {entry.teamDisplayName}
                            </span>
                            {userTeamIds.has(entry.teamId) && (
                              <span className="px-2 py-0.5 rounded-full bg-[#121315] text-[#FFD100] text-[10px] font-medium shrink-0">
                                You
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0 text-xs">
                            <span className="font-medium text-[#121315]">{placementLabel}</span>
                            <span className="text-[#4d5158] tabular-nums">{entry.points} pts</span>
                          </div>
                        </li>
                      )
                    })}
                  </ol>
                )}
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
