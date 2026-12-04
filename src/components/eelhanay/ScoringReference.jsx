import {
  EELHANAY_RANKING_STATUSES,
  EELHANAY_SCORING_RULES,
} from '../../data/eelhanayResults'

export default function ScoringReference() {
  return (
    <section
      aria-labelledby="eelhanay-scoring-heading"
      className="selens-container pb-14 sm:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 m-panel-light p-6 sm:p-8 space-y-4">
          <div className="space-y-1">
            <h2 id="eelhanay-scoring-heading" className="m-text-5 text-[#121315]">
              Official point system
            </h2>
            <p className="m-text-6 text-[#4d5158]">
              Points awarded per event placement on the EElhanay 2026 master scoreboard.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#cdd0d4] text-left text-xs font-medium text-[#4d5158]">
                  <th scope="col" className="py-2.5 pr-4">Placement</th>
                  <th scope="col" className="py-2.5 px-4 text-right">Major event</th>
                  <th scope="col" className="py-2.5 pl-4 text-right">Minor event</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#cdd0d4]">
                {EELHANAY_SCORING_RULES.map((rule) => (
                  <tr key={rule.key}>
                    <td className="py-2.5 pr-4 font-medium text-[#121315]">{rule.label}</td>
                    <td className="py-2.5 px-4 text-right tabular-nums text-[#121315]">
                      {rule.major} pts
                    </td>
                    <td className="py-2.5 pl-4 text-right tabular-nums text-[#4d5158]">
                      {rule.minor} pts
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 m-panel-dark hush-dark-scope p-6 sm:p-8 space-y-4">
          <div className="space-y-1">
            <h3 className="m-text-5 text-white">Ranking status guide</h3>
            <p className="m-text-6 text-[#a2a7ae]">
              Each event row shows the verification status of its tally.
            </p>
          </div>

          <dl className="divide-y divide-white/14 border-t border-white/14">
            {EELHANAY_RANKING_STATUSES.map((item) => (
              <div key={item.code} className="py-3.5 space-y-1">
                <dt className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/12 text-[#FFD100] text-xs font-medium">
                    {item.label}
                  </span>
                </dt>
                <dd className="m-text-6 text-[#a2a7ae]">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
