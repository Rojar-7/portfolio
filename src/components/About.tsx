import { ABOUT_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="border-t border-slate-200 dark:border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Narrative Bio */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Background</p>
              <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                {ABOUT_INFO.heading}
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {ABOUT_INFO.bio}
              </p>
            </div>

            {/* Right Clean Specification Grid */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur-sm dark:border-white/[0.08] dark:bg-[#0A101F]/80 dark:shadow-none">
                <div className="border-b border-slate-200 px-6 py-4 dark:border-white/[0.08]">
                  <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">Profile Overview</h3>
                </div>
                <dl className="divide-y divide-slate-200/80 dark:divide-white/[0.06]">
                  {ABOUT_INFO.details.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400 shrink-0">{detail.label}</dt>
                      <dd className="text-sm font-medium text-slate-900 dark:text-slate-100 sm:text-right tabular-nums">
                        {detail.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
