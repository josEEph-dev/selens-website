import { Award, Users } from 'lucide-react'

export default function PersonalTeamBanner({
  matches,
  onSelectTeam,
  onOpenMemberCard,
}) {
  if (!matches || matches.length === 0) return null

  const primary = matches[0]

  return (
    <section aria-label="Your team assignment" className="selens-container pt-6 sm:pt-8">
      <div
        style={{ borderLeftColor: primary.teamAccent }}
        className="m-panel-light m-shadow p-5 sm:p-7 border-l-4 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
      >
        <div className="space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#121315] text-[#FFD100] text-xs font-medium">
              Matched to your Student Portal account
            </span>
            {matches.map((match) => (
              <span
                key={match.id}
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${match.teamBadgeClass}`}
              >
                <span>{match.teamName} · {match.teamColorName}</span>
              </span>
            ))}
          </div>

          <h2 className="m-text-5 text-[#121315] break-words">
            You&apos;re on {matches.map((m) => m.teamDisplayName).join(' & ')}, {primary.displayName}.
          </h2>

          <p className="m-text-6 text-[#4d5158]">
            Led by {primary.teamPortrayalLabel} · Roster #{String(primary.rosterNumber).padStart(2, '0')}
            {matches.length > 1
              ? ' · Note: Your name appears in more than one team list. Confirm with the organizers if needed.'
              : '.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenMemberCard(primary)}
            className="m-btn cursor-pointer"
          >
            <span className="m-btn__label">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>View recognition card</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => onSelectTeam(primary.teamId)}
            className="m-btn-2 m-btn-2--mist cursor-pointer"
          >
            <span className="m-btn-2__label">
              <Users className="w-4 h-4" aria-hidden="true" />
              <span>View teammates</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
