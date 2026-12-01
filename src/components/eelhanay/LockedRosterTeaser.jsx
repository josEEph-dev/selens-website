import { Link } from 'react-router-dom'
import { Lock, ArrowUpRight, Users } from 'lucide-react'
import { EELHANAY_TEAMS, EELHANAY_STATS } from '../../data/eelhanay'
import { buildPortalAuthUrl } from '../../lib/portalApps'

export default function LockedRosterTeaser({ nextPath = '/portal/eelhanay', onRequestUnlock }) {
  const signUpHref = buildPortalAuthUrl('/portal/signup', nextPath)
  const signInHref = buildPortalAuthUrl('/portal/signin', nextPath)

  return (
    <section
      id="team-rosters"
      aria-labelledby="eelhanay-locked-rosters-heading"
      className="selens-container pb-14 sm:pb-20 space-y-6 scroll-mt-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h2 id="eelhanay-locked-rosters-heading" className="m-text-3 text-[#121315]">
            Teams &amp; official rosters.
          </h2>
          <p className="m-text text-[#4d5158]">
            Preview the four official EElhanay squads below. Create a SELENS Student Portal account to unlock full member rosters and find your team.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121315] text-[#FFD100] text-xs font-medium w-fit">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Members-only full roster</span>
        </span>
      </div>

      {/* Teaser Squad Cards (Names, Leaders, Official Colors, Counts Only — No Member List) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {EELHANAY_TEAMS.map((team) => (
          <button
            key={team.id}
            type="button"
            onClick={() => onRequestUnlock(`${team.name} (${team.portrayalLabel})`)}
            style={{ borderTopColor: team.accent }}
            className="text-left m-surface border-t-4 hover:shadow-[0_22px_44px_-24px_rgba(18,19,21,0.45)] transition-shadow cursor-pointer space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${team.badgeClass}`}
                >
                  {team.colorName}
                </span>
                <span className="text-xs font-medium text-[#4d5158] tabular-nums">
                  {team.memberCount} members
                </span>
              </div>
              <div>
                <h3 className="m-text-5 text-[#121315]">{team.name}</h3>
                <p className="m-text-6 text-[#4d5158] mt-0.5">
                  Led by {team.portrayalLabel}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#cdd0d4] flex items-center justify-between text-xs font-medium text-[#121315]">
              <span>Unlock team roster</span>
              <Lock className="w-3.5 h-3.5 text-[#4d5158]" aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>

      {/* Locked Callout Panel */}
      <div className="m-panel-light m-shadow p-7 sm:p-10 border-l-4 border-[#FFD100] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#121315]">
            <Users className="w-4 h-4 text-[#121315]" aria-hidden="true" />
            <span>{EELHANAY_STATS.totalRosterEntries} official participants across {EELHANAY_STATS.teamCount} teams</span>
          </div>
          <h3 className="m-text-5 text-[#121315]">
            To fully view or unlock the rosters, kindly create an account.
          </h3>
          <p className="m-text-6 text-[#4d5158]">
            Sign up with your <strong className="font-medium text-[#121315]">@msugensan.edu.ph</strong> institutional email to automatically match your squad, search teammates, and view your official EElhanay recognition card.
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
    </section>
  )
}
