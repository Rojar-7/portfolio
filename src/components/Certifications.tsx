import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, Calendar, Download, Eye, FileBadge2, RotateCcw, ShieldCheck, X, ZoomIn, ZoomOut } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

const MIN_ZOOM = 75;
const MAX_ZOOM = 150;
const ZOOM_STEP = 25;

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (!selectedCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  const handleOpenCert = (cert: CertificationItem) => {
    setZoom(100);
    setSelectedCert(cert);
  };

  return (
    <section id="certifications" className="border-t border-slate-200 dark:border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">Verified Learning</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Certifications
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
              Completed NPTEL coursework strengthening foundations in security, human-computer interaction, and industrial IoT.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delayMs={idx * 70}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 dark:border-white/[0.08] dark:bg-[#0A101F]/80 dark:shadow-none dark:hover:border-cyan-400/35">
                <div>
                  {/* Certificate Top Accent Header */}
                  <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-white/[0.07]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-cyan-300">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-medium tabular-nums text-slate-500 dark:text-slate-400">
                      {cert.issuer} <span aria-hidden="true">·</span> {cert.issuedDate}
                    </span>
                  </div>

                  {/* Certificate Title */}
                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>

                  {/* Certificate Image / Preview Frame */}
                  <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3.5 text-xs text-slate-600 dark:border-white/15 dark:bg-white/[0.02] dark:text-slate-400">
                    <FileBadge2 className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-300" aria-hidden="true" />
                    <span className="truncate">{cert.credentialIdPlaceholder}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-white/[0.07]">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                    <span>{cert.issuedDate}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => handleOpenCert(cert)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-800 dark:text-cyan-300 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>View Credential</span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal rendered via Portal above fixed navbar */}
      {selectedCert &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-preview-title"
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/60 dark:bg-[#040711]/85 p-3 sm:p-4 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <div
              className="flex h-[90dvh] max-h-[calc(100dvh-32px)] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#080E1C] dark:shadow-blue-950/60 dark:ring-1 dark:ring-cyan-400/15"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/95 px-4 py-3 dark:border-white/10 dark:bg-[#0A101F]/95 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-cyan-300">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3
                    id="certificate-preview-title"
                    className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {selectedCert.issuer} · {selectedCert.issuedDate} · {selectedCert.credentialIdPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                {/* Zoom Controls */}
                <div
                  className="hidden sm:inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-white/10 dark:bg-white/[0.03]"
                  role="group"
                  aria-label="Certificate PDF zoom controls"
                >
                  <button
                    type="button"
                    onClick={() => setZoom((prev) => Math.max(MIN_ZOOM, prev - ZOOM_STEP))}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label="Zoom out"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-[3.25rem] text-center font-mono text-xs text-slate-700 dark:text-slate-200 tabular-nums">
                    {zoom}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setZoom((prev) => Math.min(MAX_ZOOM, prev + ZOOM_STEP))}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label="Zoom in"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {zoom !== 100 && (
                    <button
                      type="button"
                      onClick={() => setZoom(100)}
                      aria-label="Reset zoom to 100%"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.08] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Download Certificate Button */}
                <a
                  href={selectedCert.certificatePdfUrl}
                  download={selectedCert.certificateFilename}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-950/20 dark:shadow-blue-950/40 whitespace-nowrap transition-all duration-200 hover:brightness-110 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download Certificate</span>
                </a>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-white/20 dark:hover:bg-white/[0.1] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  aria-label="Close certificate preview"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

              {/* Scrollable Embedded Certificate PDF Viewer */}
              <div className="min-h-0 flex-1 overflow-auto bg-slate-100 dark:bg-[#040711]/70 p-2 sm:p-4">
                <div
                  className="mx-auto transition-[width,height] duration-200"
                  style={{
                    width: `${zoom}%`,
                    minWidth: '100%',
                    height: `${zoom}%`,
                    minHeight: '100%',
                  }}
                >
                  <iframe
                    src={selectedCert.certificatePdfUrl}
                    title={`${selectedCert.title} Certificate Preview`}
                    className="h-full w-full min-h-[60vh] rounded-lg border border-white/10 bg-white"
                  />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
