import { useEffect, useState } from 'react';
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
import { Skills } from './components/Skills';
import { NAV_ITEMS } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeToast, setResumeToast] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = () => {
    setResumeToast(true);
    window.setTimeout(() => setResumeToast(false), 3200);
  };

  return (
    <div className="relative min-h-screen bg-[#040711] text-slate-100">
      {/* Subtle Ambient Background Gradients */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-ambient-glow absolute -top-40 -left-32 h-[32rem] w-[32rem] rounded-full bg-blue-600/20 blur-[120px]" />
        <div
          className="animate-ambient-glow absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan-500/15 blur-[130px]"
          style={{ animationDelay: '-5s' }}
        />
        <div
          className="animate-ambient-glow absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-indigo-600/15 blur-[130px]"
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

      <Navbar activeSection={activeSection} onDownloadResume={handleDownloadResume} />

      <main id="main-content" className="relative z-10">
        <Hero onDownloadResume={handleDownloadResume} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      <Footer />

      {/* Resume Download Feedback Toast */}
      {resumeToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl border border-cyan-400/30 bg-[#0A101F]/95 px-4 py-3 text-xs font-medium text-slate-100 shadow-2xl backdrop-blur-md"
        >
          <Check className="h-4 w-4 text-cyan-400 shrink-0" aria-hidden="true" />
          <span>Downloading Resume PDF (Antony_Rojar_Devasagayam_M_Resume.pdf)</span>
        </div>
      )}
    </div>
  );
}
