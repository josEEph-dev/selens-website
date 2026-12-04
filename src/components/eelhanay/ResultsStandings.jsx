import { Trophy } from 'lucide-react'
import {
  EELHANAY_TEAM_STANDINGS,
  formatOrdinalRank,
} from '../../data/eelhanayResults'

export default function ResultsStandings({
  selectedTeamId,
  onSelectTeam,
  userTeamIds = new Set(),
}) {
  return (
    <section
      aria-labelledby="eelhanay-standings-heading"
      className="selens-container pt-8 sm:pt-10 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h2 id="eelhanay-standings-heading" className="m-text-3 text-[#121315]">
            Overall standings.
          </h2>
          <p className="m-text-6 text-[#4d5158]">
            Select any team card to view its placement breakdown across all events.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {EELHANAY_TEAM_STANDINGS.map((team) => {
          const isSelected = selectedTeamId === team.teamId
          const isUserTeam = userTeamIds.has(team.teamId)
          const isLeader = team.rank === 1

          return (
            <button
              key={team.teamId}
              type="button"
              onClick={() => onSelectTeam(isSelected ? 'all' : team.teamId)}
              aria-pressed={isSelected}
              style={{ borderTopColor: team.accent }}
              className={`text-left rounded-[22px] p-5 sm:p-6 border border-t-4 transition-colors cursor-pointer flex flex-col justify-between gap-5 ${
                isSelected
                  ? 'bg-[#121315] border-[#121315] text-white'
                  : 'bg-white border-transparent hover:border-[#cdd0d4] text-[#121315]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium tabular-nums ${
                        isLeader
                          ? 'bg-[#FFD100] text-[#121315]'
                          : isSelected
                            ? 'bg-white/12 text-white'
                            : 'bg-[#e7e8ea] text-[#121315]'
                      }`}
                    >
                      {isLeader && <Trophy className="w-3 h-3" aria-hidden="true" />}
                      <span>{formatOrdinalRank(team.rank)}</span>
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${team.badgeClass} ${
                        isSelected && team.colorName === 'Black' ? 'ring-1 ring-white/40' : ''
                      }`}
                    >
                      {team.colorName}
                    </span>
                  </div>

                  {isUserTeam && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                        isSelected
                          ? 'bg-[#FFD100] text-[#121315]'
                          : 'bg-[#121315] text-[#FFD100]'
                      }`}
                    >
                      Your team
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="m-text-5 break-words">{team.teamName}</h3>
                  <p
                    className={`m-text-6 mt-0.5 ${
                      isSelected ? 'text-[#a2a7ae]' : 'text-[#4d5158]'
                    }`}
                  >
                    {team.portrayalLabel}
                  </p>
                </div>

                <div className="flex items-baseline justify-between gap-2 pt-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="m-text-7 tabular-nums">{team.totalPoints}</span>
                    <span
                      className={`m-text-6 ${
                        isSelected ? 'text-[#a2a7ae]' : 'text-[#4d5158]'
                      }`}
                    >
                      pts
                    </span>
                  </div>
                  <span
                    className={`text-xs tabular-nums ${
                      isLeader
                        ? isSelected
                          ? 'text-[#FFD100]'
                          : 'text-[#121315] font-medium'
                        : isSelected
                          ? 'text-[#a2a7ae]'
                          : 'text-[#4d5158]'
                    }`}
                  >
                    {isLeader ? 'Overall Champion' : `${team.pointsBehindLeader} pts behind`}
                  </span>
                </div>
              </div>

              <dl
                className={`grid grid-cols-4 gap-2 pt-4 border-t text-center ${
                  isSelected ? 'border-white/14' : 'border-[#cdd0d4]'
                }`}
              >
                <div>
                  <dt className={`text-[11px] ${isSelected ? 'text-[#a2a7ae]' : 'text-[#4d5158]'}`}>
                    Champ
                  </dt>
                  <dd className="m-text-4 tabular-nums mt-0.5">{team.counts.champion}</dd>
                </div>
                <div>
                  <dt className={`text-[11px] ${isSelected ? 'text-[#a2a7ae]' : 'text-[#4d5158]'}`}>
                    1st
                  </dt>
                  <dd className="m-text-4 tabular-nums mt-0.5">{team.counts['1st']}</dd>
                </div>
                <div>
                  <dt className={`text-[11px] ${isSelected ? 'text-[#a2a7ae]' : 'text-[#4d5158]'}`}>
                    2nd
                  </dt>
                  <dd className="m-text-4 tabular-nums mt-0.5">{team.counts['2nd']}</dd>
                </div>
                <div>
                  <dt className={`text-[11px] ${isSelected ? 'text-[#a2a7ae]' : 'text-[#4d5158]'}`}>
                    3rd
                  </dt>
                  <dd className="m-text-4 tabular-nums mt-0.5">{team.counts['3rd']}</dd>
                </div>
              </dl>
            </button>
          )
        })}
      </div>
    </section>
  )
}
