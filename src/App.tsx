import { useEffect, useState } from 'react';
import { Route, Routes, Navigate, useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumePreviewModal } from './components/ResumePreviewModal';
import { Skills } from './components/Skills';
import { PERSONAL_INFO } from './data/portfolioData';

export type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'portfolio-theme';

export default function App() {
  const { pathname } = useLocation();
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [resumeToast, setResumeToast] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage unavailable
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  const handleDownloadResume = () => {
    setResumeToast(true);
    window.setTimeout(() => setResumeToast(false), 3200);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-[#040711] dark:text-slate-100 transition-colors duration-300">
      {/* Subtle Ambient Background Gradients */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-ambient-glow absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-blue-400/15 dark:bg-blue-600/20 blur-[120px]" />
        <div
          className="animate-ambient-glow absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan-400/15 dark:bg-cyan-500/15 blur-[130px]"
          style={{ animationDelay: '-5s' }}
        />
        <div
          className="animate-ambient-glow absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-indigo-400/10 dark:bg-indigo-600/15 blur-[130px]"
          style={{ animationDelay: '-9s' }}
        />
      </div>

      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<Hero onOpenResume={() => setResumePreviewOpen(true)} />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/certifications" element={<Certifications />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />

      <ResumePreviewModal
        isOpen={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
        onDownloadResume={handleDownloadResume}
      />

      {/* Resume Download Feedback Toast */}
      {resumeToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl border border-blue-200 bg-white/95 px-4 py-3 text-xs font-medium text-slate-800 shadow-lg backdrop-blur-md dark:border-cyan-400/30 dark:bg-[#0A101F]/95 dark:text-slate-100 dark:shadow-2xl"
        >
          <Check className="h-4 w-4 text-blue-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
          <span>Downloading Resume PDF ({PERSONAL_INFO.resumeFilename})</span>
        </div>
      )}
    </div>
  );
}
