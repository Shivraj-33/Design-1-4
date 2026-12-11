import { profileData } from '../data/profile';
import { ROLE_PRESETS, type RolePresetId } from '../data/themes';
import { MetricCounter, ViewportReveal } from './MotionPrimitives';
import { SpotlightCard } from './lab/SpotlightTiltCard';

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
      className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 border-y border-[var(--border-glass)] bg-[var(--bg-surface-strong)]/40"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {items.map((item, index) => (
            <ViewportReveal key={item.id} delayMs={index * 65} distancePx={12}>
              <SpotlightCard className="p-6 h-full flex flex-col justify-between">
                <div className="flex items-baseline justify-between gap-4">
                  <MetricCounter
                    value={item.value}
                    className="font-display font-semibold text-4xl sm:text-[2.75rem] text-[var(--accent-primary)] tabular-nums tracking-tight"
                  />
                  <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[var(--accent-secondary)] tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-4">
                  <h2 className="font-sans text-sm sm:text-[15px] font-semibold text-[var(--ink-primary)]">
                    {item.label}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                    {item.context}
                  </p>
                </div>
              </SpotlightCard>
            </ViewportReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
