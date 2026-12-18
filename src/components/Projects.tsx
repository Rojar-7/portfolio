import { useEffect, useState } from 'react';
import { Check, ExternalLink, FolderGit2, Github, Maximize2, Users, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface PlaceholderNotice {
  projectTitle: string;
  linkType: 'GitHub Repository' | 'Live Demo';
  currentValue: string;
}

export function Projects() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);
  const [placeholderNotice, setPlaceholderNotice] = useState<PlaceholderNotice | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxProject(null);
        setPlaceholderNotice(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    project: ProjectItem,
    type: 'GitHub Repository' | 'Live Demo',
    url: string,
    isPlaceholder: boolean
  ) => {
    if (isPlaceholder) {
      e.preventDefault();
      setPlaceholderNotice({
        projectTitle: project.title,
        linkType: type,
        currentValue: url,
      });
    }
  };

  return (
    <section id="projects" className="border-t border-slate-200 dark:border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Selected Work</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Practical full-stack and frontend applications built with reusable architecture and responsive user experiences.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-10">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 90}>
              <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur-sm transition-colors duration-200 hover:border-blue-300 dark:border-white/[0.08] dark:bg-[#0A101F]/80 dark:shadow-none dark:hover:border-blue-400/30">
                <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                  {/* Project Visual Preview */}
                  <div
                    className={`relative overflow-hidden bg-slate-100 dark:bg-[#060B16] lg:col-span-6 ${
                      index % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    {!failedImages[project.id] ? (
                      <button
                        type="button"
                        onClick={() => setLightboxProject(project)}
                        className="relative block h-full min-h-[260px] w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
                        aria-label={`Open full preview of ${project.title}`}
                      >
                        <img
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImages((prev) => ({ ...prev, [project.id]: true }))}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040711]/75 via-transparent to-transparent opacity-80" />
                        <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#040711]/80 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition-colors group-hover:border-cyan-400/40 group-hover:text-white">
                          <Maximize2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                          <span>Inspect Visual</span>
                        </span>
                      </button>
                    ) : (
                      <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[#0B132B] to-[#081020] p-8 text-center">
                        <FolderGit2 className="mb-3 h-10 w-10 text-cyan-400" aria-hidden="true" />
                        <p className="font-display text-base font-semibold text-white">{project.title}</p>
                        <p className="mt-1 text-xs text-slate-400">Screenshot placeholder</p>
                      </div>
                    )}
                  </div>

                  {/* Project Content */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 ${
                      index % 2 === 1 ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono font-medium tabular-nums text-blue-600 dark:text-cyan-300">
                          Project {project.indexLabel}
                        </span>
                        {project.collaborationNote && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-300">
                              <Users className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{project.collaborationNote}</span>
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-3 text-balance font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      <div className="mt-5">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">Key Features</p>
                        <ul className="mt-2.5 space-y-2">
                          {project.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Technologies & Action Links */}
                    <div className="mt-7 border-t border-slate-200 pt-5 dark:border-white/[0.08]">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                        <span className="text-slate-500 dark:text-slate-400">Stack:</span>
                        {project.technologies.map((tech, techIdx) => (
                          <span key={tech} className="inline-flex items-center gap-2.5">
                            <span className="text-slate-900 dark:text-slate-100">{tech}</span>
                            {techIdx < project.technologies.length - 1 && (
                              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={project.githubUrl}
                          target={project.githubIsPlaceholder ? undefined : '_blank'}
                          rel={project.githubIsPlaceholder ? undefined : 'noopener noreferrer'}
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              project,
                              'GitHub Repository',
                              project.githubUrl,
                              project.githubIsPlaceholder
                            )
                          }
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-blue-300 hover:bg-blue-50 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-blue-400/45 dark:hover:bg-blue-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          <Github className="h-4 w-4 text-slate-600 dark:text-slate-300" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>

                        <a
                          href={project.liveDemoUrl}
                          target={project.liveDemoIsPlaceholder ? undefined : '_blank'}
                          rel={project.liveDemoIsPlaceholder ? undefined : 'noopener noreferrer'}
                          onClick={(e) =>
                            handleLinkClick(
                              e,
                              project,
                              'Live Demo',
                              project.liveDemoUrl,
                              project.liveDemoIsPlaceholder
                            )
                          }
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Project Visual Preview */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxProject.title} visual preview`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/65 dark:bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setLightboxProject(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#080E1C]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-white/10">
              <div>
                <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">{lightboxProject.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lightboxProject.technologies.join(' · ')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-slate-100 dark:bg-[#040711]">
              <img
                src={lightboxProject.imageUrl}
                alt={lightboxProject.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Editable Placeholder URL Notice Modal */}
      {placeholderNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project link placeholder notice"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setPlaceholderNotice(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0A101F] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-cyan-400">Editable Placeholder Link</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">
                  {placeholderNotice.linkType}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPlaceholderNotice(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close notice"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              No {placeholderNotice.linkType.toLowerCase()} URL has been supplied yet for{' '}
              <span className="font-medium text-white">{placeholderNotice.projectTitle}</span>. Update the{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                PROJECTS
              </code>{' '}
              entry in{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                src/data/portfolioData.ts
              </code>{' '}
              with your live URL and set its placeholder flag to{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-200">false</code>.
            </p>
            <div className="mt-5 flex justify-end gap-3">
              {placeholderNotice.linkType === 'GitHub Repository' && (
                <a
                  href={placeholderNotice.currentValue}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/[0.06]"
                >
                  <span>Visit GitHub Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setPlaceholderNotice(null)}
                className="min-h-[40px] rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
