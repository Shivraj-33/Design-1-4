import { profileData } from '../data/profile';
import { ViewportReveal } from './MotionPrimitives';
import { NAV_ITEMS } from './Navbar';

export function Footer() {
  return (
    <footer className="bg-[var(--bg-footer)] text-white border-t border-[var(--accent)]/40 transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <ViewportReveal distancePx={12}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="md:col-span-5 space-y-3">
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[var(--accent)]">
                {profileData.demoBadgeText}
              </p>
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-white">
                {profileData.fullName}
              </h2>
              <p className="text-sm text-white/85">{profileData.designation}</p>
              <p className="text-sm text-white/70">
                {profileData.department} · {profileData.institution}
              </p>
              <p className="text-xs text-white/65">{profileData.location}</p>
            </div>

            <div className="no-print md:col-span-4">
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--accent)] mb-4">
                Monograph Index
              </h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-white/80 hover:text-white underline-offset-4 hover:underline transition-colors inline-flex items-baseline gap-1.5"
                    >
                      <span className="text-[10px] tabular-nums text-[var(--accent)]">
                        {item.code}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--accent)]">
                Correspondence
              </h3>
              <p className="text-sm">
                <a
                  href={`mailto:${profileData.email}`}
                  className="text-white hover:text-[var(--accent)] underline decoration-white/30 underline-offset-4 transition-colors"
                >
                  {profileData.email}
                </a>
              </p>
              <p className="text-xs text-white/70 leading-relaxed">
                Reusable commercial academic portfolio master template. Replace centralized profile
                files prior to institutional deployment.
              </p>
            </div>
          </div>
        </ViewportReveal>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-white/75">
          <p>
            © {new Date().getFullYear()} {profileData.fullName} (Sample Portfolio Template). All
            illustrative content.
          </p>

          <p className="text-white/85">
            {profileData.incubationCredit.prefix}{' '}
            <a
              href={profileData.incubationCredit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--accent)] hover:text-white underline underline-offset-4 transition-colors"
            >
              {profileData.incubationCredit.linkText}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
