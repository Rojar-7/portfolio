import { useEffect, useState } from 'react';
import { Award, Calendar, ExternalLink, FileBadge2, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="certifications" className="border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-400">Verified Learning</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Certifications
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Completed NPTEL coursework strengthening foundations in security, human-computer interaction, and industrial IoT.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delayMs={idx * 70}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0A101F]/80 p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/35">
                <div>
                  {/* Certificate Top Accent Header */}
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-cyan-300">
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-medium tabular-nums text-slate-400">
                      {cert.issuer} <span aria-hidden="true">·</span> {cert.issuedDate}
                    </span>
                  </div>

                  {/* Certificate Title */}
                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-white">
                    {cert.title}
                  </h3>

                  {/* Certificate Image / Preview Frame Placeholder */}
                  <div className="mt-5 flex items-center gap-3 rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-3.5 text-xs text-slate-400">
                    <FileBadge2 className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
                    <span className="truncate">{cert.credentialIdPlaceholder}</span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>{cert.issuedDate}</span>
                  </span>

                  {cert.isPlaceholder ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/10 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-500/10 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Certificate Verification / Image Placeholder Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0A101F] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-cyan-300">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-cyan-400">
                    {selectedCert.issuer} · {selectedCert.issuedDate}
                  </p>
                  <h3 className="font-display text-base font-semibold text-white">
                    {selectedCert.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center">
              <FileBadge2 className="mx-auto mb-2 h-8 w-8 text-blue-300" aria-hidden="true" />
              <p className="text-sm font-medium text-white">Certificate Asset &amp; Verification Slot</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Add your NPTEL certificate verification URL or scanned certificate image in{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan-200">
                  src/data/portfolioData.ts
                </code>{' '}
                under <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-cyan-200">CERTIFICATIONS</code>.
              </p>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="min-h-[40px] rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
