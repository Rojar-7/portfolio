import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Code2, Eye, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Clean Availability Indicator (No pulsing dot) */}
              <div className="mb-6 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-cyan-700 dark:text-cyan-300">
                <Briefcase className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                <span>{PERSONAL_INFO.availability}</span>
              </div>

              {/* Name & Role Header */}
              <div className="mb-4 space-y-1">
                <p className="font-display text-base sm:text-lg font-semibold tracking-wide text-slate-800 dark:text-slate-200">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{PERSONAL_INFO.role}</p>
              </div>

              {/* Main Impact Headline */}
              <h1 className="text-balance font-display text-[clamp(2.25rem,4.3vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white">
                {PERSONAL_INFO.headlineLead}{' '}
                <span className="animate-gradient-text bg-gradient-to-r from-blue-600 via-cyan-600 to-indigo-600 dark:from-blue-400 dark:via-cyan-300 dark:to-purple-400 bg-clip-text text-transparent">
                  {PERSONAL_INFO.headlineAccent}
                </span>
              </h1>

              {/* Summary Description */}
              <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
                {PERSONAL_INFO.heroDescription}
              </p>
            </div>

            {/* Action Buttons & Social Links */}
            <div className="mt-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to="/projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/50 whitespace-nowrap shrink-0 transition-all duration-200 hover:brightness-110 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-5 py-2.5 text-sm font-medium text-blue-700 whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-100 hover:text-blue-900 dark:border-blue-400/30 dark:bg-blue-500/10 dark:text-blue-100 dark:hover:border-cyan-400/50 dark:hover:bg-blue-500/20 dark:hover:text-white active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Eye className="h-4 w-4 text-blue-600 dark:text-cyan-300 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span>View Resume</span>
                </button>

                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-transparent px-4 py-2.5 text-sm font-medium text-slate-600 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-slate-200 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:border-white/10 dark:hover:bg-white/[0.04] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Mail className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  <span>Contact Me</span>
                </Link>
              </div>

              <div className="flex items-center gap-3.5 pt-1">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-xs transition-all duration-200 hover:border-blue-400/50 hover:bg-blue-50 hover:text-blue-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:shadow-none dark:hover:border-blue-400/40 dark:hover:bg-blue-500/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-xs transition-all duration-200 hover:border-cyan-500/50 hover:bg-cyan-50 hover:text-cyan-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:shadow-none dark:hover:border-cyan-400/40 dark:hover:bg-cyan-500/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Visual Container */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70 dark:border-white/15 dark:bg-[#0A101F] dark:shadow-2xl dark:shadow-blue-950/50 dark:ring-1 dark:ring-cyan-400/10">
              {!imageFailed ? (
                <img
                  src={PERSONAL_INFO.heroImageUrl}
                  alt={PERSONAL_INFO.heroImageAlt}
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B132B] via-[#0F172A] to-[#081020] p-8 text-center">
                  <Code2 className="mb-3 h-10 w-10 text-cyan-400" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">{PERSONAL_INFO.name}</p>
                  <p className="mt-1 text-sm text-slate-400">{PERSONAL_INFO.role}</p>
                </div>
              )}

              {/* Measured Bottom Contrast Scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040711]/95 via-[#040711]/60 to-transparent p-5 pt-16">
                <p className="text-sm font-medium text-white">{PERSONAL_INFO.name}</p>
                <p className="mt-0.5 text-xs text-slate-300">
                  Francis Xavier Engineering College <span aria-hidden="true">·</span> {PERSONAL_INFO.role}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Academic & Focus Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur-sm dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#080E1C]/80 dark:shadow-none sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="p-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Degree Program</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">B.E. Computer Science &amp; Engineering</p>
          </div>
          <div className="p-5 sm:border-l sm:border-slate-200 dark:sm:border-white/[0.08] lg:border-l-0">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Expected Graduation</p>
            <p className="mt-1 font-mono text-sm font-medium tabular-nums text-slate-900 dark:text-white">2024 – 2028</p>
          </div>
          <div className="p-5 sm:border-t sm:border-slate-200 dark:sm:border-white/[0.08] lg:border-t-0">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Academic Standing</p>
            <p className="mt-1 font-mono text-sm font-medium tabular-nums text-cyan-700 dark:text-cyan-300">CGPA 7.8</p>
          </div>
          <div className="p-5 sm:border-t sm:border-l sm:border-slate-200 dark:sm:border-white/[0.08] lg:border-t-0 lg:border-l-0">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Primary Focus</p>
            <p className="mt-1 font-display text-sm font-semibold text-slate-900 dark:text-white">Full Stack Development</p>
          </div>
        </div>
      </div>
    </section>
  );
}
