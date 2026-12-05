import { profileData } from '../data/profile';
import { ROLE_PRESETS, type RolePresetId } from '../data/themes';
import { MetricCounter, ViewportReveal } from './MotionPrimitives';

interface AcademicHighlightsProps {
  rolePreset: RolePresetId;
}

export function AcademicHighlights({ rolePreset }: AcademicHighlightsProps) {
  const activeRole = ROLE_PRESETS[rolePreset];

  const items = profileData.highlights.map((item, idx) =>
    idx === 0
      ? {
          ...item,
          value: activeRole.highlightOverrides.expValue,
          label: activeRole.highlightOverrides.expLabel,
          context: activeRole.highlightOverrides.expContext,
        }
      : item
  );

  return (
    <section
      aria-label="Academic highlights"
      className="border-y border-[var(--hairline)] bg-[var(--bg-tint)]/75 transition-colors duration-200"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
          {items.map((item, index) => (
            <ViewportReveal
              key={item.id}
              delayMs={index * 75}
              distancePx={12}
              className="py-8 sm:py-9 sm:px-6 first:pl-0 last:pr-0 flex flex-col justify-between"
            >
              <div className="flex items-baseline justify-between gap-4">
                <MetricCounter
                  value={item.value}
                  className="font-serif font-semibold text-4xl sm:text-5xl text-[var(--brand-primary)] tabular-nums tracking-tight"
                />
                <span className="text-[11px] font-medium tracking-[0.2em] text-[var(--accent)] tabular-nums">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-3">
                <h2 className="font-sans text-sm sm:text-[15px] font-semibold text-[var(--ink-primary)]">
                  {item.label}
                </h2>
                <p className="mt-1 text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                  {item.context}
                </p>
              </div>
            </ViewportReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
