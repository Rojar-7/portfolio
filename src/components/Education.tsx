import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section id="education" className="border-t border-slate-200 dark:border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Academic Background</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Education
            </h2>
          </div>
        </Reveal>

        <div className="mt-12">
          {EDUCATION.map((item) => (
            <Reveal key={item.degree}>
              <div className="relative pl-8 sm:pl-10">
                {/* Vertical Timeline Spine */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 bottom-2 left-3 w-px bg-gradient-to-b from-blue-500 via-cyan-500/50 to-transparent dark:from-blue-400 dark:via-cyan-400/50"
                />
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 left-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-blue-500 bg-slate-50 dark:border-cyan-300 dark:bg-[#040711]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600 dark:bg-cyan-400" />
                </span>

                <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur-sm transition-colors duration-200 hover:border-blue-300 dark:border-white/[0.08] dark:bg-[#0A101F]/80 dark:shadow-none dark:hover:border-blue-400/30 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                        <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="font-mono tabular-nums">{item.period}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                        {item.degree}
                      </h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-medium text-slate-900 dark:text-slate-100">{item.institution}</span>
                        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      </p>
                    </div>

                    <div className="shrink-0 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 dark:border-blue-400/25 dark:bg-blue-500/10 sm:text-right">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Current CGPA</p>
                      <p className="font-mono text-lg font-bold tabular-nums text-slate-900 dark:text-white">{item.cgpa}</p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2 border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-600 dark:border-white/[0.07] dark:text-slate-300">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
