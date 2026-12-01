import { Award, Calendar, MapPin } from 'lucide-react'
import { EELHANAY_EVENT } from '../../data/eelhanay'

export default function EventOverviewSection({
  highlightedMember,
  onOpenMemberCard,
  isLocked = false,
  onRequestUnlock,
}) {
  return (
    <section className="selens-container py-8 sm:py-12" aria-labelledby="eelhanay-about-heading">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
        {/* Left 7 Cols: About EElhanay + Core Values + Venue Timeline */}
        <article className="lg:col-span-7 m-panel-light p-6 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h2 id="eelhanay-about-heading" className="m-text-3 text-[#121315]">
                What EElhanay is all about.
              </h2>
              <p className="m-text text-[#4d5158] max-w-prose">
                Rooted in the spirit of <strong className="font-medium text-[#121315]">Ilhanay</strong> — getting to know one another — EElhanay brings Electrical Engineering students at Mindanao State University – General Santos together into four mixed squads for three days of team challenges, camaraderie, and departmental pride.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              {EELHANAY_EVENT.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[18px] bg-[#e7e8ea]/75 p-4 sm:p-5 space-y-2"
                >
                  <h3 className="m-text-4 text-[#121315]">{pillar.title}</h3>
                  <p className="m-text-6 text-[#4d5158]">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#cdd0d4]">
            <h3 className="m-text-5 text-[#121315]">Event flow &amp; venues</h3>
            <ol className="divide-y divide-[#cdd0d4] border-t border-[#cdd0d4]">
              {EELHANAY_EVENT.schedule.map((item) => (
                <li
                  key={item.step}
                  className="grid grid-cols-[36px_1fr] gap-x-3 gap-y-1 py-4"
                >
                  <span className="m-text-4 text-[#121315] tabular-nums row-span-3 pt-0.5">
                    {item.step}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="m-text font-medium text-[#121315]">{item.title}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#e7e8ea] text-[#121315]">
                      <Calendar className="w-3 h-3" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                  </div>
                  <p className="m-text-6 text-[#121315] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#4d5158] shrink-0" aria-hidden="true" />
                    <span>{item.venue}</span>
                  </p>
                  <p className="m-text-6 text-[#4d5158]">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </article>

        {/* Right 5 Cols: Official Recognition Citation Panel */}
        <aside
          aria-labelledby="eelhanay-citation-heading"
          className="lg:col-span-5 m-panel-dark hush-dark-scope p-6 sm:p-10 flex flex-col justify-between gap-7"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/14">
              <div className="flex items-center gap-2.5">
                <img
                  src="/website-assets/university-seal.png"
                  alt="Mindanao State University Seal"
                  className="w-7 h-7 object-contain"
                />
                <img
                  src="/website-assets/coe-logo.png"
                  alt="College of Engineering Logo"
                  className="w-7 h-7 object-contain"
                />
                <img
                  src="/website-assets/selens-logo.png"
                  alt="SELENS Logo"
                  className="w-7 h-7 object-contain"
                />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD100]/15 text-[#FFD100] text-xs font-medium">
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Official citation</span>
              </span>
            </div>

            <div className="space-y-3">
              <h2 id="eelhanay-citation-heading" className="m-text-5 text-white">
                {EELHANAY_EVENT.name}: {EELHANAY_EVENT.tagline}
              </h2>

              {highlightedMember && (
                <div className="rounded-[14px] bg-white/[0.07] border border-white/12 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-[#a2a7ae]">Previewing for</p>
                    <p className="m-text font-medium text-white truncate">
                      {highlightedMember.displayName}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FFD100] text-[#121315] text-xs font-medium shrink-0">
                    {highlightedMember.teamDisplayName}
                  </span>
                </div>
              )}

              <blockquote className="space-y-4 border-l-2 border-[#FFD100] pl-4 m-text text-white/90">
                <p className="leading-relaxed">
                  &ldquo;{EELHANAY_EVENT.name}: {EELHANAY_EVENT.tagline}{' '}
                  {EELHANAY_EVENT.citationBody}&rdquo;
                </p>
                <p className="m-text-6 text-[#a2a7ae] leading-relaxed">
                  {EELHANAY_EVENT.givenLine}
                </p>
              </blockquote>
            </div>
          </div>

          <div className="pt-5 border-t border-white/14 space-y-3">
            <p className="m-text-6 text-[#a2a7ae]">
              {isLocked
                ? 'Create a SELENS Student Portal account or sign in to unlock all 4 team rosters and preview your personalized squad recognition card.'
                : 'Select any participant from the team rosters below to open their personalized squad card and shareable link.'}
            </p>
            {isLocked && onRequestUnlock ? (
              <button
                type="button"
                onClick={onRequestUnlock}
                className="m-btn-2 m-btn-2--dark cursor-pointer"
              >
                <span className="m-btn-2__label">Unlock full access</span>
              </button>
            ) : highlightedMember ? (
              <button
                type="button"
                onClick={() => onOpenMemberCard(highlightedMember)}
                className="m-btn-2 m-btn-2--dark cursor-pointer"
              >
                <span className="m-btn-2__label">Open full recognition card</span>
              </button>
            ) : null}
          </div>
        </aside>
      </div>
    </section>
  )
}
