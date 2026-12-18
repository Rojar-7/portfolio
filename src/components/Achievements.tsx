import { useState } from 'react';
import { Award, Eye, Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';
import { CertificatePreviewModal } from './CertificatePreviewModal';
import { Reveal } from './Reveal';

function AchievementIcon({ tier }: { tier: AchievementItem['tier'] }) {
  if (tier === 'gold') {
    return <Trophy className="h-5 w-5 text-amber-600 dark:text-amber-300" aria-hidden="true" />;
  }
  if (tier === 'silver') {
    return <Medal className="h-5 w-5 text-amber-600 dark:text-amber-200" aria-hidden="true" />;
  }
  return <Award className="h-5 w-5 text-amber-600 dark:text-amber-300" aria-hidden="true" />;
}

export function Achievements() {
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);

  return (
    <section id="achievements" className="border-t border-slate-200 dark:border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-600 dark:text-amber-300">Recognition &amp; Competitions</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Achievements
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Podium finishes across technical presentation, conversational AI building, and collaborative hackathon sprints.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 80}>
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-b from-amber-50/80 via-white to-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_18px_40px_-12px_rgba(217,119,6,0.18),0_8px_20px_-8px_rgba(15,23,42,0.08)] dark:border-amber-400/20 dark:bg-gradient-to-b dark:from-amber-500/[0.07] dark:via-[#0A101F]/90 dark:to-[#0A101F] dark:shadow-none dark:hover:border-amber-300/45 dark:hover:from-amber-500/[0.11] dark:hover:shadow-[0_18px_40px_-12px_rgba(245,158,11,0.22),0_8px_20px_-8px_rgba(4,7,17,0.85)]">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-200 bg-amber-100/70 transition-transform duration-200 group-hover:scale-105 dark:border-amber-400/30 dark:bg-amber-400/10">
                      <AchievementIcon tier={item.tier} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
                      {item.rank}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.context}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-amber-200/70 pt-3.5 text-xs font-medium text-amber-800 dark:border-amber-400/10 dark:text-amber-200/80">
                  <span>{item.rank}</span>

                  {item.certificatePdfUrl && item.certificateFilename && (
                    <button
                      type="button"
                      onClick={() => setSelectedAchievement(item)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-amber-700 transition-colors hover:bg-amber-100/80 hover:text-amber-900 dark:text-amber-300 dark:hover:bg-amber-400/10 dark:hover:text-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <CertificatePreviewModal
        isOpen={Boolean(selectedAchievement?.certificatePdfUrl)}
        title={selectedAchievement?.title ?? ''}
        subtitle={
          selectedAchievement
            ? `${selectedAchievement.rank} · ${selectedAchievement.certificateFilename ?? ''}`
            : ''
        }
        pdfUrl={selectedAchievement?.certificatePdfUrl ?? ''}
        filename={selectedAchievement?.certificateFilename ?? ''}
        onClose={() => setSelectedAchievement(null)}
      />
    </section>
  );
}
