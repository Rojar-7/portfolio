import {
  Braces,
  Code2,
  Cpu,
  FileCode2,
  LayoutGrid,
  MonitorSmartphone,
  Palette,
  Terminal,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

function SkillIcon({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  const baseClass = 'h-5 w-5 text-cyan-300 transition-transform duration-200 group-hover:scale-110';
  switch (iconKey) {
    case 'html':
      return <FileCode2 className={baseClass} aria-hidden="true" />;
    case 'css':
      return <Palette className={baseClass} aria-hidden="true" />;
    case 'js':
      return <Braces className={baseClass} aria-hidden="true" />;
    case 'react':
      return <LayoutGrid className={baseClass} aria-hidden="true" />;
    case 'responsive':
      return <MonitorSmartphone className={baseClass} aria-hidden="true" />;
    case 'java':
      return <Code2 className={baseClass} aria-hidden="true" />;
    case 'c':
      return <Cpu className={baseClass} aria-hidden="true" />;
    case 'python':
      return <Terminal className={baseClass} aria-hidden="true" />;
  }
}

export function Skills() {
  return (
    <section id="skills" className="border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-400">Core Capabilities</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Technologies and programming languages I use to design responsive interfaces and build structured software.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal
              key={category.title}
              delayMs={idx * 80}
              className={idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <div className="h-full rounded-2xl border border-white/[0.08] bg-[#0A101F]/75 p-6 sm:p-8 backdrop-blur-sm">
                <div className="border-b border-white/[0.08] pb-5">
                  <h3 className="font-display text-xl font-semibold text-white">{category.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-400">{category.subtitle}</p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-start gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/35 hover:bg-blue-500/[0.06]"
                    >
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0F172A]">
                        <SkillIcon iconKey={skill.iconKey} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-white">{skill.name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{skill.context}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
