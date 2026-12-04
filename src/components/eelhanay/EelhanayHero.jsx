import { Link } from 'react-router-dom'
import { Calendar, MapPin, Users, Award, ArrowLeft, Search, Lock, Trophy } from 'lucide-react'
import { EELHANAY_EVENT, EELHANAY_STATS } from '../../data/eelhanay'

export default function EelhanayHero({
  fromPortal = false,
  isLocked = false,
  resultsPath = '/portal/eelhanay/results',
  onJumpToSearch,
}) {
  const crumbs = fromPortal
    ? [
        { label: 'Home', href: '/' },
        { label: 'Student Portal', href: '/portal' },
        { label: EELHANAY_EVENT.name },
      ]
    : [
        { label: 'Home', href: '/' },
        { label: 'Projects', href: '/projects' },
        { label: EELHANAY_EVENT.name },
      ]

  return (
    <section className="selens-page-header" aria-labelledby="eelhanay-title">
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
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD100] text-[#121315] text-xs font-medium">
                  <span
                    className="w-2 h-2 rounded-full bg-[#121315]"
                    aria-hidden="true"
                  />
                  <span>Ongoing project · {EELHANAY_EVENT.dates}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-medium">
                  A.Y. {EELHANAY_EVENT.academicYear}
                </span>
              </div>

              <h1
                id="eelhanay-title"
                className="m-text-2 text-white break-words [overflow-wrap:anywhere]"
              >
                {EELHANAY_EVENT.name}
                <span className="text-[#FFD100]">.</span>
              </h1>

              <p className="m-text-5 text-white/90 max-w-2xl font-normal">
                {EELHANAY_EVENT.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onJumpToSearch}
                  className="m-btn-2 m-btn-2--dark cursor-pointer"
                >
                  <span className="m-btn-2__label">
                    {isLocked ? (
                      <>
                        <Lock className="w-4 h-4" aria-hidden="true" />
                        <span>Unlock team rosters</span>
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" aria-hidden="true" />
                        <span>Find your team</span>
                      </>
                    )}
                  </span>
                </button>
                <Link to={resultsPath} className="m-btn-2 m-btn-2--dark">
                  <span className="m-btn-2__label">
                    <Trophy className="w-4 h-4" aria-hidden="true" />
                    <span>Event results</span>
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
                  <Calendar className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[#a2a7ae]">Event dates</dt>
                    <dd className="text-white font-medium mt-0.5">{EELHANAY_EVENT.dates}</dd>
                  </div>
                </div>
                <div className="py-3.5 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[#a2a7ae]">Main venue</dt>
                    <dd className="text-white font-medium mt-0.5">{EELHANAY_EVENT.mainVenue}</dd>
                  </div>
                </div>
                <div className="py-3.5 flex items-start gap-3">
                  <Award className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[#a2a7ae]">Culmination &amp; recognition</dt>
                    <dd className="text-white font-medium mt-0.5">
                      Dec 3, 2026 · {EELHANAY_EVENT.recognitionVenue}
                    </dd>
                  </div>
                </div>
                <div className="pt-3.5 flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#FFD100] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-[#a2a7ae]">Squads &amp; roster</dt>
                    <dd className="text-white font-medium mt-0.5 tabular-nums">
                      {EELHANAY_STATS.teamCount} teams · {EELHANAY_STATS.totalRosterEntries} roster slots
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
