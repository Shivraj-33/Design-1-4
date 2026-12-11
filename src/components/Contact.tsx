import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Info, Mail, MapPin, Send } from 'lucide-react';
import { profileData } from '../data/profile';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/contactValidation';
import { AcademicProfileButtons } from './AcademicProfileButtons';
import { ViewportReveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './lab/SpotlightTiltCard';

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  honeypot: '',
};

interface ContactProps {
  prefilledSubject?: { text: string; nonce: number } | null;
}

export function Contact({ prefilledSubject }: ContactProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    fullName: string;
    subject: string;
  } | null>(null);
  const formOpenedAtRef = useRef<number>(Date.now() - 1000);

  useEffect(() => {
    if (!prefilledSubject?.text) return;
    setValues((prev) => ({
      ...prev,
      subject: prefilledSubject.text,
    }));
    setErrors((prev) => {
      if (!prev.subject) return prev;
      const next = { ...prev };
      delete next.subject;
      return next;
    });
    setSubmittedSummary(null);
  }, [prefilledSubject]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateContactForm(values, formOpenedAtRef.current, Date.now());

    if (!result.valid) {
      setErrors(result.errors);
      setSubmittedSummary(null);
      return;
    }

    setErrors({});
    setSubmittedSummary({
      fullName: values.fullName.trim(),
      subject: values.subject.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[var(--border-glass)] bg-[var(--bg-surface-strong)]/20"
    >
      <div className="max-w-[1280px] mx-auto">
        <SectionHeader
          index="10"
          eyebrow="Academic Correspondence"
          title="Contact & Institutional Details"
          subtitle="Illustrative contact coordinates and demonstration inquiry form for academic collaborations, keynote invitations, and doctoral mentorship questions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <ViewportReveal distancePx={14} className="lg:col-span-5 space-y-6">
            <SpotlightCard className="p-7 space-y-6">
              <div>
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--accent-primary)]">
                  {profileData.demoBadgeText}
                </span>
                <h3 className="mt-2 font-display font-semibold text-2xl text-[var(--ink-primary)]">
                  {profileData.fullName}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                  {profileData.designation}
                </p>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {profileData.department}, {profileData.institution}
                </p>
              </div>

              <div className="pt-5 border-t border-[var(--border-glass)] space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[var(--accent-primary)] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[var(--ink-primary)]">{profileData.location}</p>
                    <p className="text-xs text-[var(--ink-secondary)]">{profileData.officeRoom}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[var(--accent-primary)] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="font-medium text-[var(--accent-primary)] underline decoration-[var(--accent-primary)]/40 underline-offset-4 hover:brightness-110 transition-colors"
                    >
                      {profileData.email}
                    </a>
                    <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                      {profileData.officeHours}
                    </p>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            <div className="lab-glass p-5 sm:p-6 space-y-5">
              <div>
                <h4 className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[var(--accent-primary)] mb-3">
                  Academic &amp; Research Profiles
                </h4>
                <AcademicProfileButtons variant="card" />
              </div>

              <div className="pt-4 border-t border-[var(--border-glass)]">
                <h4 className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[var(--ink-secondary)] mb-3">
                  Sample Academic Registry Identifiers
                </h4>
                <ul className="divide-y divide-[var(--border-glass)]">
                  {profileData.demoAcademicLinks.map((link) => (
                    <li key={link.id} className="py-3 first:pt-1 last:pb-1">
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-[var(--ink-primary)]">{link.label}</span>
                        <span className="font-mono text-xs text-[var(--accent-primary)]">
                          {link.handle}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{link.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ViewportReveal>

          <ViewportReveal
            delayMs={70}
            distancePx={14}
            className="no-print lg:col-span-7 lab-glass-elevated p-7 sm:p-9"
          >
            <div className="flex items-start gap-3 p-4 mb-6 rounded-2xl bg-[var(--bg-surface-strong)]/80 border border-[var(--border-glass)] text-xs text-[var(--ink-secondary)]">
              <Info
                className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="leading-relaxed">
                <strong className="text-[var(--ink-primary)]">Template Demonstration Notice:</strong>{' '}
                This inquiry form validates inputs and anti-spam checks locally in the browser.
                Because this portfolio displays fictional sample credentials, no email is
                transmitted to a live mail server.
              </p>
            </div>

            {submittedSummary && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 p-4 rounded-2xl bg-[var(--glow-primary)] border border-[var(--accent-primary)]/45 flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-sm text-[var(--ink-primary)]">
                  <p className="font-semibold text-[var(--accent-primary)]">
                    Demonstration Inquiry Validated
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--ink-secondary)]">
                    Thank you, {submittedSummary.fullName}. Your sample message regarding “
                    {submittedSummary.subject}” passed validation in demo mode (no live email was
                    dispatched).
                  </p>
                </div>
              </div>
            )}

            {errors.form && (
              <div
                role="alert"
                className="mb-6 p-4 rounded-2xl bg-rose-500/12 border border-rose-500/45 text-sm text-rose-800"
              >
                {errors.form}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.honeypot}
                  onChange={(e) => setValues((prev) => ({ ...prev, honeypot: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-fullname"
                    className="block font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--ink-secondary)] mb-2"
                  >
                    Full Name <span className="text-[var(--accent-primary)]">*</span>
                  </label>
                  <input
                    id="contact-fullname"
                    name="fullName"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => setValues((prev) => ({ ...prev, fullName: e.target.value }))}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                    placeholder="Dr. Kavita Rao"
                    className="w-full h-11 px-3.5 rounded-xl bg-[var(--bg-surface-strong)]/80 border border-[var(--border-glass)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] transition-colors"
                  />
                  {errors.fullName && (
                    <p id="error-fullname" className="mt-1.5 text-xs text-rose-700 font-medium">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--ink-secondary)] mb-2"
                  >
                    Email Address <span className="text-[var(--accent-primary)]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="name@institution.edu"
                    className="w-full h-11 px-3.5 rounded-xl bg-[var(--bg-surface-strong)]/80 border border-[var(--border-glass)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] transition-colors"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-700 font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--ink-secondary)] mb-2"
                >
                  Subject <span className="text-[var(--accent-primary)]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => setValues((prev) => ({ ...prev, subject: e.target.value }))}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Research Collaboration / Seminar Invitation"
                  className="w-full h-11 px-3.5 rounded-xl bg-[var(--bg-surface-strong)]/80 border border-[var(--border-glass)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] transition-colors"
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-700 font-medium">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--ink-secondary)] mb-2"
                >
                  Message <span className="text-[var(--accent-primary)]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Share details regarding your academic inquiry..."
                  className="w-full p-3.5 rounded-xl bg-[var(--bg-surface-strong)]/80 border border-[var(--border-glass)] text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] transition-colors"
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-700 font-medium">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold bg-[var(--accent-primary)] text-[var(--accent-ink)] hover:brightness-110 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Sample Inquiry</span>
                </button>

                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  Client-side validation &amp; honeypot protected
                </span>
              </div>
            </form>
          </ViewportReveal>
        </div>
      </div>
    </section>
  );
}
