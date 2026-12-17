import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedSubmission, setPreparedSubmission] = useState<FormValues | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setPreparedSubmission({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
  };

  const handleCopy = async (text: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const buildMailtoHref = (submission: FormValues) => {
    const body = `Name: ${submission.name}\nEmail: ${submission.email}\n\n${submission.message}`;
    return `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      submission.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-cyan-400">Get In Touch</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Have a Project in Mind? Let&apos;s Connect.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Available for Full Stack Developer internships, collaborative software projects, and entry-level engineering opportunities.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0A101F]/80 p-6 sm:p-8 backdrop-blur-sm">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">Direct Channels</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Reach out directly via email, phone, or professional profiles.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Email */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="flex min-w-0 items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-cyan-300">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-slate-400">Email</span>
                        <span className="block truncate text-sm font-medium text-white group-hover:text-cyan-300 transition-colors">
                          {PERSONAL_INFO.email}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      aria-label="Copy email address"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                    <a
                      href={PERSONAL_INFO.phoneHref}
                      className="flex min-w-0 items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-cyan-300">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-slate-400">Phone</span>
                        <span className="block font-mono text-sm font-medium tabular-nums text-white group-hover:text-cyan-300 transition-colors">
                          {PERSONAL_INFO.phoneDisplay}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(PERSONAL_INFO.phoneDisplay, 'phone')}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      aria-label="Copy phone number"
                    >
                      {copiedField === 'phone' ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <p className="text-xs font-medium text-slate-400">Developer Profiles</p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:bg-blue-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-slate-300" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>

                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-slate-300" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delayMs={90} className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0A101F]/80 p-6 sm:p-8 backdrop-blur-sm">
              {preparedSubmission ? (
                <div className="space-y-5" role="status" aria-live="polite">
                  <div className="flex items-start gap-3 rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-4">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        Message Draft Ready
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        Your message has been validated and prepared locally. Because this static portfolio does not connect to an external mail server, use the options below to send it directly via your email app or copy it.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#060B16] p-4 text-sm text-slate-300 space-y-2">
                    <p>
                      <span className="text-slate-400">From:</span> {preparedSubmission.name} ({preparedSubmission.email})
                    </p>
                    <p>
                      <span className="text-slate-400">Subject:</span> {preparedSubmission.subject}
                    </p>
                    <p className="border-t border-white/[0.07] pt-2 whitespace-pre-wrap text-slate-200">
                      {preparedSubmission.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref(preparedSubmission)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          `Subject: ${preparedSubmission.subject}\nFrom: ${preparedSubmission.name} (${preparedSubmission.email})\n\n${preparedSubmission.message}`,
                          'draft'
                        )
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/[0.08]"
                    >
                      {copiedField === 'draft' ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setPreparedSubmission(null);
                        setValues(INITIAL_VALUES);
                      }}
                      className="inline-flex min-h-[44px] items-center rounded-lg px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-white"
                    >
                      Compose Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`mt-2 w-full rounded-xl border bg-[#060B16] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                          errors.name ? 'border-rose-400/70' : 'border-white/10 focus:border-cyan-400/50'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`mt-2 w-full rounded-xl border bg-[#060B16] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                          errors.email ? 'border-rose-400/70' : 'border-white/10 focus:border-cyan-400/50'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, subject: e.target.value }));
                        if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                      }}
                      placeholder="Internship opportunity or project inquiry"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#060B16] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                        errors.subject ? 'border-rose-400/70' : 'border-white/10 focus:border-cyan-400/50'
                      }`}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me about the role, team, or project details..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#060B16] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                        errors.message ? 'border-rose-400/70' : 'border-white/10 focus:border-cyan-400/50'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-400">
                      Prepares a ready-to-send email draft without needing a backend server.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
