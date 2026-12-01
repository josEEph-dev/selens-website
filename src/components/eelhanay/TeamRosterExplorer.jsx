import { useMemo } from 'react'
import { Search, X, Users, Award } from 'lucide-react'
import {
  EELHANAY_TEAMS,
  EELHANAY_STATS,
  searchEelhanayMembers,
} from '../../data/eelhanay'

export default function TeamRosterExplorer({
  searchInputRef,
  query,
  onQueryChange,
  selectedTeamId,
  onTeamChange,
  onSelectMember,
  matchedMemberIds = new Set(),
}) {
  const filteredMembers = useMemo(
    () => searchEelhanayMembers(query, selectedTeamId),
    [query, selectedTeamId]
  )

  const groupedTeams = useMemo(() => {
    const byTeam = new Map()
    filteredMembers.forEach((member) => {
      if (!byTeam.has(member.teamId)) byTeam.set(member.teamId, [])
      byTeam.get(member.teamId).push(member)
    })

    return EELHANAY_TEAMS.filter((team) => {
      if (selectedTeamId !== 'all' && team.id !== selectedTeamId) return false
      if (query.trim()) return (byTeam.get(team.id)?.length || 0) > 0
      return true
    }).map((team) => ({
      ...team,
      visibleMembers: byTeam.get(team.id) || [],
    }))
  }, [filteredMembers, selectedTeamId, query])

  const hasActiveFilter = Boolean(query.trim()) || selectedTeamId !== 'all'

  return (
    <section
      id="team-rosters"
      aria-labelledby="eelhanay-rosters-heading"
      className="selens-container pb-14 sm:pb-20 space-y-6 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h2 id="eelhanay-rosters-heading" className="m-text-3 text-[#121315]">
            Teams &amp; official rosters.
          </h2>
          <p className="m-text text-[#4d5158]">
            Search your name to confirm your squad assignment, or filter by team to meet your teammates.
          </p>
        </div>
        <p className="m-text-6 text-[#4d5158] tabular-nums" role="status" aria-live="polite">
          Showing <strong className="font-medium text-[#121315]">{filteredMembers.length}</strong> of{' '}
          {EELHANAY_STATS.totalRosterEntries} roster slots
        </p>
      </div>

      {/* Search + Team Filter Controls */}
      <div className="m-surface space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-6 m-field">
            <label htmlFor="eelhanay-member-search" className="m-field__label">
              Find your name or squad
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#4d5158] pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="eelhanay-member-search"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Type your first name, surname, or team..."
                className="m-field__control !pl-11 !pr-11"
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full inline-flex items-center justify-center text-[#4d5158] hover:bg-[#cdd0d4]/60 hover:text-[#121315] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-1.5">
            <span className="m-field__label block">Filter by squad</span>
            <div className="selens-chip-row" role="group" aria-label="Filter by team">
              <button
                type="button"
                aria-pressed={selectedTeamId === 'all'}
                onClick={() => onTeamChange('all')}
                className="selens-chip !border !border-[#cdd0d4]"
              >
                <span>All teams</span>
                <span className="ml-1.5 opacity-75 tabular-nums">({EELHANAY_STATS.totalRosterEntries})</span>
              </button>
              {EELHANAY_TEAMS.map((team) => {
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
                    <span>{team.displayName} ({team.leader})</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* 4-Squad Quick Overview Cards (shown when viewing all teams without a search query) */}
        {!query.trim() && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-[#cdd0d4]">
            {EELHANAY_TEAMS.map((team) => {
              const isSelected = selectedTeamId === team.id
              return (
                <button
                  key={team.id}
                  type="button"
                  onClick={() => onTeamChange(isSelected ? 'all' : team.id)}
                  aria-pressed={isSelected}
                  style={{ borderTopColor: team.accent }}
                  className={`text-left rounded-[16px] p-4 border border-t-4 transition-colors cursor-pointer space-y-2.5 ${
                    isSelected
                      ? 'bg-[#121315] border-[#121315] text-white'
                      : 'bg-[#e7e8ea]/65 border-transparent hover:border-[#121315]/30 text-[#121315]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${team.badgeClass} ${
                        isSelected && team.colorName === 'Black' ? 'ring-1 ring-white/40' : ''
                      }`}
                    >
                      <span>{team.colorName}</span>
                    </span>
                    <span
                      className={`text-xs font-medium tabular-nums ${
                        isSelected ? 'text-[#FFD100]' : 'text-[#4d5158]'
                      }`}
                    >
                      {team.memberCount} members
                    </span>
                  </div>
                  <div>
                    <p className="m-text-4 font-medium">{team.name}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        isSelected ? 'text-[#a2a7ae]' : 'text-[#4d5158]'
                      }`}
                    >
                      {team.portrayalLabel}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Results / Team Panels */}
      {groupedTeams.length === 0 ? (
        <div
          role="status"
          className="m-panel-light py-14 px-6 text-center space-y-4"
        >
          <Users className="w-8 h-8 text-[#4d5158] mx-auto" aria-hidden="true" />
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="m-text-5 text-[#121315]">No matching member found</h3>
            <p className="m-text-6 text-[#4d5158]">
              No roster entry matched &ldquo;{query.trim()}&rdquo;
              {selectedTeamId !== 'all' ? ' in the selected team' : ''}. Try searching by first name or surname alone.
            </p>
          </div>
          {hasActiveFilter && (
            <div className="flex flex-wrap justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  onQueryChange('')
                  onTeamChange('all')
                }}
                className="m-btn cursor-pointer"
              >
                <span className="m-btn__label">Reset search &amp; filters</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {groupedTeams.map((team) => (
            <section
              key={team.id}
              aria-labelledby={`team-heading-${team.id}`}
              style={{ borderTopColor: team.accent }}
              className="m-panel-light overflow-hidden border-t-4"
            >
              <header className="px-5 sm:px-8 py-5 border-b border-[#cdd0d4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0 ring-4 ring-[#e7e8ea]"
                    style={{ backgroundColor: team.accent }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <h3
                      id={`team-heading-${team.id}`}
                      className="m-text-5 text-[#121315] break-words"
                    >
                      {team.name}
                    </h3>
                    <p className="m-text-6 text-[#4d5158]">
                      Led by {team.portrayalLabel}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${team.badgeClass}`}
                  >
                    {team.colorName} team
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#e7e8ea] text-[#121315] text-xs font-medium tabular-nums">
                    {query.trim()
                      ? `${team.visibleMembers.length} of ${team.memberCount} shown`
                      : `${team.memberCount} members`}
                  </span>
                </div>
              </header>

              <ul
                role="list"
                className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
              >
                {team.visibleMembers.map((member) => {
                  const isYou = matchedMemberIds.has(member.id)
                  return (
                    <li key={member.id}>
                      <button
                        type="button"
                        onClick={() => onSelectMember(member)}
                        className={`w-full text-left px-3.5 py-3 rounded-[14px] border transition-colors flex items-center justify-between gap-3 group cursor-pointer ${
                          isYou
                            ? 'bg-[#FFD100]/18 border-[#121315] text-[#121315]'
                            : 'bg-[#e7e8ea]/45 border-transparent hover:bg-[#e7e8ea] hover:border-[#cdd0d4] text-[#121315]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-xs font-medium text-[#4d5158] tabular-nums w-6 shrink-0">
                            {String(member.rosterNumber).padStart(2, '0')}
                          </span>
                          <span className="m-text-4 text-[#121315] truncate font-medium">
                            {member.displayName}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {isYou && (
                            <span className="px-2 py-0.5 rounded-full bg-[#121315] text-[#FFD100] text-[11px] font-medium">
                              You
                            </span>
                          )}
                          <Award
                            className="w-4 h-4 text-[#4d5158] opacity-60 group-hover:opacity-100 group-hover:text-[#121315] transition-opacity"
                            aria-hidden="true"
                          />
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  )
}
