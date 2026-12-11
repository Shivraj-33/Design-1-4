import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { profileData, type AcademicSocialProfile } from '../data/profile';

interface AcademicProfileButtonsProps {
  variant?: 'hero' | 'card' | 'footer';
  className?: string;
}

function ProfileIcon({ id }: { id: AcademicSocialProfile['id'] }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true" fill="currentColor">
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.5 17.5V10.5H6.2V17.5H8.5M7.35 9.5C8.1 9.5 8.7 8.9 8.7 8.15C8.7 7.4 8.1 6.8 7.35 6.8C6.6 6.8 6 7.4 6 8.15C6 8.9 6.6 9.5 7.35 9.5M18 17.5V13.4C18 11.45 16.95 10.3 15.15 10.3C13.95 10.3 13.25 10.95 12.95 11.55V10.5H10.75C10.8 11.15 10.75 17.5 10.75 17.5H13.05V13.6C13.05 13.38 13.07 13.17 13.15 13.02C13.35 12.57 13.78 12.1 14.53 12.1C15.53 12.1 15.7 12.87 15.7 13.8V17.5H18Z" />
        </svg>
      );
    case 'google-scholar':
      return <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />;
    case 'researchgate':
      return (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-4 h-4 rounded text-[9px] font-mono font-bold tracking-tighter bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] shrink-0"
        >
          RG
        </span>
      );
    case 'orcid':
      return (
        <span
          aria-hidden="true"
          className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-mono font-bold bg-[var(--accent-secondary)]/15 text-[var(--accent-secondary)] shrink-0"
        >
          iD
        </span>
      );
  }
}

export function AcademicProfileButtons({
  variant = 'hero',
  className = '',
}: AcademicProfileButtonsProps) {
  if (variant === 'footer') {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        {profileData.academicProfiles.map((profile) => (
          <a
            key={profile.id}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Open"
            aria-label={`${profile.label} profile (${profile.handle})`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
          >
            <span className="text-[var(--accent-primary)]">
              <ProfileIcon id={profile.id} />
            </span>
            <span>{profile.shortLabel}</span>
            <ArrowUpRight className="w-3 h-3 opacity-65" aria-hidden="true" />
          </a>
        ))}
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 ${className}`}>
        {profileData.academicProfiles.map((profile) => (
          <a
            key={profile.id}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Open"
            className="group flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-elevated)] transition-all duration-150"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span className="w-7 h-7 rounded-xl bg-[var(--bg-surface-strong)] border border-[var(--border-glass)] inline-flex items-center justify-center text-[var(--accent-primary)] shrink-0">
                <ProfileIcon id={profile.id} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                  {profile.label}
                </span>
                <span className="block font-mono text-[10.5px] text-[var(--ink-muted)] truncate">
                  {profile.handle}
                </span>
              </span>
            </span>
            <ArrowUpRight
              className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {profileData.academicProfiles.map((profile) => (
        <a
          key={profile.id}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Open"
          aria-label={`${profile.label} (${profile.handle})`}
          className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--border-glass)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:-translate-y-0.5 transition-all duration-150 backdrop-blur-md shadow-xs"
        >
          <span className="text-[var(--accent-primary)]">
            <ProfileIcon id={profile.id} />
          </span>
          <span>{profile.shortLabel}</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      ))}
    </div>
  );
}
