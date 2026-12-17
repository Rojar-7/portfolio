import { Award, Medal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

function AchievementIcon({ tier }: { tier: AchievementItem['tier'] }) {
  if (tier === 'gold') {
    return <Trophy className="h-5 w-5 text-amber-300" aria-hidden="true" />;
  }
  if (tier === 'silver') {
    return <Medal className="h-5 w-5 text-amber-200" aria-hidden="true" />;
  }
  return <Award className="h-5 w-5 text-amber-300" aria-hidden="true" />;
}

export function Achievements() {
  return (
    <section id="achievements" className="border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-amber-300">Recognition &amp; Competitions</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Achievements
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Podium finishes across technical presentation, conversational AI building, and collaborative hackathon sprints.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 80}>
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-amber-400/20 bg-gradient-to-b from-amber-500/[0.07] via-[#0A101F]/90 to-[#0A101F] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300/45">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 transition-transform duration-200 group-hover:scale-105">
                      <AchievementIcon tier={item.tier} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-amber-300">
                      {item.rank}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {item.context}
                  </p>
                </div>

                <div className="mt-6 border-t border-amber-400/10 pt-3.5 text-xs font-medium text-amber-200/80">
                  {item.rank} <span aria-hidden="true">·</span> {item.title}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
