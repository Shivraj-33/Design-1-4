import { profileData } from '../data/profile';
import { AcademicProfileButtons } from './AcademicProfileButtons';
import { ViewportReveal } from './MotionPrimitives';
import { NAV_ITEMS } from './Navbar';

interface FooterProps {
  onNavigate?: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[var(--bg-surface-strong)]/65 text-[var(--ink-primary)] border-t border-[var(--border-glass)]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <ViewportReveal distancePx={12}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-glass)]">
            <div className="md:col-span-5 space-y-3">
              <p className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--accent-primary)]">
                {profileData.demoBadgeText}
              </p>
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[var(--ink-primary)]">
                {profileData.fullName}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)]">{profileData.designation}</p>
              <p className="text-sm text-[var(--ink-secondary)]">
                {profileData.department} · {profileData.institution}
              </p>
              <p className="font-mono text-xs text-[var(--ink-muted)]">{profileData.location}</p>
            </div>

            <div className="no-print md:col-span-4">
              <h3 className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[var(--accent-primary)] mb-4">
                Portfolio Sections
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate(item.id);
                        }
                      }}
                      className="text-[var(--ink-secondary)] hover:text-[var(--accent-primary)] transition-colors inline-flex items-baseline gap-1.5"
                    >
                      <span className="font-mono text-[10px] tabular-nums text-[var(--accent-primary)]">
                        {item.code}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3.5">
              <h3 className="font-mono text-xs font-semibold tracking-[0.16em] uppercase text-[var(--accent-primary)]">
                Correspondence &amp; Profiles
              </h3>
              <p className="text-sm">
                <a
                  href={`mailto:${profileData.email}`}
                  className="text-[var(--ink-primary)] hover:text-[var(--accent-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors"
                >
                  {profileData.email}
                </a>
              </p>
              <div className="no-print">
                <AcademicProfileButtons variant="footer" />
              </div>
              <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
                Reusable commercial academic portfolio master template. Replace centralized profile
                files prior to institutional deployment.
              </p>
            </div>
          </div>
        </ViewportReveal>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[var(--ink-secondary)]">
          <p>
            © {new Date().getFullYear()} {profileData.fullName} (Sample Portfolio Template). All
            illustrative content.
          </p>

          <p className="text-[var(--ink-primary)]">
            {profileData.incubationCredit.prefix}{' '}
            <a
              href={profileData.incubationCredit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--accent-primary)] hover:underline underline-offset-4 transition-colors"
            >
              {profileData.incubationCredit.linkText}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
