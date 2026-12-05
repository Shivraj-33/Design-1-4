export interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
}

export function parseMetricValue(raw: string): ParsedMetric {
  const trimmed = raw.trim();
  const match = trimmed.match(/^([^\d-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { prefix: '', target: 0, suffix: trimmed };
  }
  return {
    prefix: match[1] ?? '',
    target: Number(match[2]),
    suffix: match[3] ?? '',
  };
}

export function easeOutCubic(progress: number): number {
  const clamped = Math.min(1, Math.max(0, progress));
  return 1 - Math.pow(1 - clamped, 3);
}

export function formatInterpolatedMetric(parsed: ParsedMetric, progress: number): string {
  const eased = easeOutCubic(progress);
  const current = Math.round(parsed.target * eased);
  return `${parsed.prefix}${current}${parsed.suffix}`;
}

export function computeScrollProgress(
  scrollY: number,
  scrollHeight: number,
  viewportHeight: number
): number {
  const maxScroll = Math.max(0, scrollHeight - viewportHeight);
  if (maxScroll <= 0) return 0;
  return Math.min(1, Math.max(0, scrollY / maxScroll));
}

export function computeParallaxOffset(
  elementCenterY: number,
  viewportHeight: number,
  maxShiftPx: number = 16
): number {
  if (viewportHeight <= 0) return 0;
  const normalized = (elementCenterY - viewportHeight / 2) / (viewportHeight / 2);
  const clamped = Math.min(1, Math.max(-1, normalized));
  return Math.round(clamped * maxShiftPx * 100) / 100;
}
