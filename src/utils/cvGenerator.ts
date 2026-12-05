import type { ProfileData } from '../data/profile';
import type { EducationItem, ExperienceItem } from '../data/journey';
import type { Publication } from '../data/publications';
import type { AchievementItem } from '../data/achievements';

function sanitizePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, (ch) => {
      if (ch === '–' || ch === '—') return '-';
      if (ch === '·') return '|';
      if (ch === '’' || ch === '‘') return "'";
      if (ch === '“' || ch === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export interface CvDocumentInput {
  profile: ProfileData;
  education: EducationItem[];
  experience: ExperienceItem[];
  publications: Publication[];
  achievements: AchievementItem[];
}

export function buildSampleCvPdfBytes(input: CvDocumentInput): Uint8Array {
  const commands: string[] = [];
  let y = 760;

  const drawLine = (
    text: string,
    opts: { font?: 'F1' | 'F2'; size?: number; indent?: number; step?: number } = {}
  ) => {
    const font = opts.font ?? 'F1';
    const size = opts.size ?? 10;
    const indent = opts.indent ?? 54;
    const step = opts.step ?? size + 4;
    if (y < 52) return;
    commands.push(
      `BT /${font} ${size} Tf 1 0 0 1 ${indent} ${y} Tm (${sanitizePdfText(text)}) Tj ET`
    );
    y -= step;
  };

  const drawRule = () => {
    if (y < 56) return;
    commands.push(`0.75 w 0.11 0.21 0.36 RG 54 ${y + 4} m 558 ${y + 4} l S`);
    y -= 10;
  };

  drawLine(input.profile.demoBadgeText, { font: 'F2', size: 8.5, step: 15 });
  drawLine(input.profile.fullName, { font: 'F2', size: 20, step: 24 });
  for (const line of wrapText(`${input.profile.designation} | ${input.profile.department}`, 82)) {
    drawLine(line, { font: 'F1', size: 11, step: 15 });
  }
  for (const line of wrapText(`${input.profile.institution}, ${input.profile.location}`, 88)) {
    drawLine(line, { font: 'F1', size: 10, step: 14 });
  }
  for (const line of wrapText(`Email: ${input.profile.email}  |  ${input.profile.heroMetadata.join(' | ')}`, 92)) {
    drawLine(line, { font: 'F1', size: 9, step: 13 });
  }
  y -= 3;
  drawRule();

  drawLine('ACADEMIC PROFILE', { font: 'F2', size: 11, step: 15 });
  for (const line of wrapText(input.profile.about.leadParagraph, 88)) {
    drawLine(line, { font: 'F1', size: 9.5, step: 13 });
  }
  y -= 6;

  drawLine('ACADEMIC QUALIFICATIONS (SAMPLE)', { font: 'F2', size: 11, step: 15 });
  for (const edu of input.education) {
    for (const line of wrapText(`${edu.year}  -  ${edu.degree} | ${edu.institution}`, 88)) {
      drawLine(line, { font: 'F1', size: 9.5, step: 13 });
    }
  }
  y -= 6;

  drawLine('PROFESSIONAL APPOINTMENTS (SAMPLE)', { font: 'F2', size: 11, step: 15 });
  for (const exp of input.experience) {
    for (const line of wrapText(`${exp.period}  -  ${exp.role}, ${exp.institution}`, 88)) {
      drawLine(line, { font: 'F1', size: 9.5, step: 13 });
    }
  }
  y -= 6;

  drawLine('SELECTED ILLUSTRATIVE PUBLICATIONS (FICTIONAL)', { font: 'F2', size: 11, step: 15 });
  for (const pub of input.publications.slice(0, 4)) {
    const wrapped = wrapText(`[${pub.year}] ${pub.title} (${pub.venue})`, 88);
    for (const line of wrapped) {
      drawLine(line, { font: 'F1', size: 9, step: 12 });
    }
    y -= 2;
  }
  y -= 4;

  drawLine('ILLUSTRATIVE AWARDS & RECOGNITION', { font: 'F2', size: 11, step: 15 });
  for (const ach of input.achievements.slice(0, 4)) {
    for (const line of wrapText(`${ach.year}  -  ${ach.title} (${ach.institution})`, 90)) {
      drawLine(line, { font: 'F1', size: 9, step: 12.5 });
    }
  }
  y -= 10;
  drawRule();
  drawLine('Note: Fictional template CV generated for academic portfolio demonstration.', {
    font: 'F1',
    size: 8.5,
    step: 12,
  });

  const streamContent = commands.join('\n');
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent);

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  const header = '%PDF-1.4\n';
  const chunks: string[] = [header];
  const offsets: number[] = [0];
  let runningBytes = encoder.encode(header).length;

  for (const obj of objects) {
    offsets.push(runningBytes);
    chunks.push(obj);
    runningBytes += encoder.encode(obj).length;
  }

  const xrefOffset = runningBytes;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i += 1) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  chunks.push(xref, trailer);

  return encoder.encode(chunks.join(''));
}
