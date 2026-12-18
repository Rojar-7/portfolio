import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, Download, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

interface CertificatePreviewModalProps {
  isOpen: boolean;
  title: string;
  subtitle: string;
  pdfUrl: string;
  filename: string;
  onClose: () => void;
}

const MIN_ZOOM = 75;
const MAX_ZOOM = 150;
const ZOOM_STEP = 25;

export function CertificatePreviewModal({
  isOpen,
  title,
  subtitle,
  pdfUrl,
  filename,
  onClose,
}: CertificatePreviewModalProps) {
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    if (!isOpen) return;
    setZoom(100);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="achievement-certificate-preview-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/60 dark:bg-[#040711]/85 p-3 sm:p-4 backdrop-blur-md"
      onClick={onClose}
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
                id="achievement-certificate-preview-title"
                className="font-display text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate"
              >
                {title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{subtitle}</p>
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
              href={pdfUrl}
              download={filename}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-blue-950/20 dark:shadow-blue-950/40 whitespace-nowrap transition-all duration-200 hover:brightness-110 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download Certificate</span>
            </a>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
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
              src={pdfUrl}
              title={`${title} Certificate Preview`}
              className="h-full w-full min-h-[60vh] rounded-lg border border-white/10 bg-white"
            />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
