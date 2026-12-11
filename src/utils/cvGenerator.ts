import type { ProfileData } from '../data/profile';
import type { EducationItem, ExperienceItem } from '../data/journey';
import type { GrantOrPatentEntry } from '../data/grantsAndTeaching';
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

/** Approximate width in pt for Helvetica / Courier text right-alignment */
function estimateTextWidth(text: string, size: number, mono = false): number {
  if (mono) return text.length * size * 0.6;
  return text.length * size * 0.51;
}

export interface CvDocumentInput {
  profile: ProfileData;
  education: EducationItem[];
  experience: ExperienceItem[];
  grants?: GrantOrPatentEntry[];
  publications: Publication[];
  achievements: AchievementItem[];
}

const LEFT = 48;
const RIGHT = 564;
const TOP = 746;
const BOTTOM = 58;

const COLOR = {
  inkPrimary: '0.110 0.075 0.055',
  inkBody: '0.227 0.169 0.133',
  inkSecondary: '0.357 0.286 0.243',
  inkMuted: '0.471 0.392 0.341',
  amber: '0.706 0.325 0.035',
  amberSoft: '0.840 0.660 0.520',
  rose: '0.745 0.071 0.235',
  pillFill: '0.984 0.969 0.953',
  pillStroke: '0.880 0.855 0.830',
  ruleLight: '0.890 0.865 0.840',
};

type FontKey = 'F1' | 'F2' | 'F3' | 'F4';

export function buildSampleCvPdfBytes(input: CvDocumentInput): Uint8Array {
  const pages: string[][] = [[]];
  let currentPage = pages[0];
  let y = TOP;

  const ensureSpace = (neededPt: number) => {
    if (y - neededPt < BOTTOM) {
      currentPage = [];
      pages.push(currentPage);
      y = TOP;
    }
  };

  const drawText = (
    text: string,
    opts: {
      x?: number;
      yPos?: number;
      font?: FontKey;
      size?: number;
      color?: string;
      rightAlignTo?: number;
    } = {}
  ) => {
    const font = opts.font ?? 'F1';
    const size = opts.size ?? 9.5;
    const color = opts.color ?? COLOR.inkPrimary;
    const clean = sanitizePdfText(text);
    const x =
      opts.rightAlignTo !== undefined
        ? Math.max(LEFT, opts.rightAlignTo - estimateTextWidth(text, size, font === 'F3'))
        : (opts.x ?? LEFT);
    const drawY = opts.yPos ?? y;
    currentPage.push(
      `${color} rg BT /${font} ${size} Tf 1 0 0 1 ${x.toFixed(1)} ${drawY.toFixed(1)} Tm (${clean}) Tj ET`
    );
  };

  const drawLine = (
    text: string,
    opts: {
      x?: number;
      font?: FontKey;
      size?: number;
      step?: number;
      color?: string;
    } = {}
  ) => {
    const size = opts.size ?? 9.5;
    const step = opts.step ?? size + 4;
    ensureSpace(step);
    drawText(text, { x: opts.x, font: opts.font, size, color: opts.color });
    y -= step;
  };

  const drawHLine = (color: string, thickness = 0.8, yOffset = 4, spaceAfter = 12) => {
    currentPage.push(
      `${thickness} w ${color} RG ${LEFT} ${(y + yOffset).toFixed(1)} m ${RIGHT} ${(y + yOffset).toFixed(1)} l S`
    );
    y -= spaceAfter;
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(34);
    y -= 6;
    drawText(title.toUpperCase(), {
      x: LEFT,
      font: 'F2',
      size: 9.5,
      color: COLOR.amber,
    });
    y -= 16;
  };

  // ===========================================================================
  // MASTHEAD (Matches CvPreviewModal 2-column header)
  // ===========================================================================
  const mastheadTopY = y;
  drawText(input.profile.demoBadgeText.toUpperCase(), {
    x: LEFT,
    yPos: mastheadTopY,
    font: 'F3',
    size: 7.8,
    color: COLOR.amber,
  });
  drawText(input.profile.email, {
    yPos: mastheadTopY,
    font: 'F3',
    size: 8.2,
    color: COLOR.amber,
    rightAlignTo: RIGHT,
  });

  const nameY = mastheadTopY - 22;
  drawText(input.profile.fullName, {
    x: LEFT,
    yPos: nameY,
    font: 'F2',
    size: 20,
    color: COLOR.inkPrimary,
  });
  drawText(input.profile.officeRoom, {
    yPos: mastheadTopY - 14,
    font: 'F3',
    size: 8,
    color: COLOR.inkSecondary,
    rightAlignTo: RIGHT,
  });
  drawText(input.profile.heroMetadata.slice(0, 2).join(' | '), {
    yPos: mastheadTopY - 27,
    font: 'F3',
    size: 7.8,
    color: COLOR.inkMuted,
    rightAlignTo: RIGHT,
  });

  y = nameY - 15;
  for (const line of wrapText(`${input.profile.designation} | ${input.profile.department}`, 68)) {
    drawLine(line, { font: 'F2', size: 9.5, step: 13, color: COLOR.inkSecondary });
  }
  for (const line of wrapText(`${input.profile.institution} | ${input.profile.location}`, 74)) {
    drawLine(line, { font: 'F1', size: 9, step: 13, color: COLOR.inkSecondary });
  }
  y -= 4;
  drawHLine(COLOR.amberSoft, 1.4, 2, 12);

  // ===========================================================================
  // 01 · ACADEMIC PROFILE & CORE EXPERTISE
  // ===========================================================================
  drawSectionHeading('01 | Academic Profile & Core Expertise');
  for (const line of wrapText(input.profile.about.leadParagraph, 90)) {
    drawLine(line, { font: 'F1', size: 9.2, step: 13.5, color: COLOR.inkBody });
  }
  y -= 5;

  // Expertise Pills (matches rounded chips in preview)
  let pillX = LEFT;
  let pillY = y;
  const pillHeight = 16;
  const pillGapX = 6;
  const pillGapY = 6;

  for (const area of input.profile.about.areasOfExpertise) {
    const labelWidth = estimateTextWidth(area, 8.2, false);
    const pillW = Math.ceil(labelWidth + 16);
    if (pillX + pillW > RIGHT) {
      pillX = LEFT;
      pillY -= pillHeight + pillGapY;
    }
    if (pillY - pillHeight - 8 < BOTTOM) {
      currentPage = [];
      pages.push(currentPage);
      y = TOP;
      pillY = y;
      pillX = LEFT;
    }
    // Pill fill + stroke rectangle
    currentPage.push(
      `0.6 w ${COLOR.pillFill} rg ${COLOR.pillStroke} RG ${pillX.toFixed(1)} ${(pillY - 12).toFixed(1)} ${pillW.toFixed(1)} ${pillHeight} re B`
    );
    drawText(area, {
      x: pillX + 8,
      yPos: pillY - 7,
      font: 'F1',
      size: 8.2,
      color: COLOR.inkSecondary,
    });
    pillX += pillW + pillGapX;
  }
  y = pillY - pillHeight - 10;

  // ===========================================================================
  // 02 · ACADEMIC QUALIFICATIONS (SAMPLE)
  // ===========================================================================
  drawSectionHeading('02 | Academic Qualifications (Sample)');
  for (const edu of input.education) {
    const focusLines = wrapText(edu.focus, 80);
    const blockHeight = 28 + focusLines.length * 12 + 8;
    ensureSpace(blockHeight);

    const blockTop = y + 8;
    drawText(edu.degree, { x: LEFT + 11, yPos: y, font: 'F2', size: 9.5, color: COLOR.inkPrimary });
    drawText(edu.year, { yPos: y, font: 'F3', size: 8.8, color: COLOR.amber, rightAlignTo: RIGHT });
    y -= 12.5;
    drawLine(`${edu.institution} | ${edu.location}`, {
      x: LEFT + 11,
      font: 'F1',
      size: 8.5,
      step: 12,
      color: COLOR.inkSecondary,
    });
    for (const fl of focusLines) {
      drawLine(fl, { x: LEFT + 11, font: 'F1', size: 8.3, step: 11.5, color: COLOR.inkMuted });
    }
    const blockBottom = y + 8;
    currentPage.push(
      `1.6 w ${COLOR.amberSoft} RG ${LEFT + 2} ${blockTop.toFixed(1)} m ${LEFT + 2} ${blockBottom.toFixed(1)} l S`
    );
    y -= 6;
  }

  // ===========================================================================
  // 03 · PROFESSIONAL APPOINTMENTS (SAMPLE)
  // ===========================================================================
  drawSectionHeading('03 | Professional Appointments (Sample)');
  for (const exp of input.experience) {
    const bulletLines = exp.highlights.flatMap((h) =>
      wrapText(h, 80).map((line, i) => (i === 0 ? `- ${line}` : `  ${line}`))
    );
    const blockHeight = 28 + bulletLines.length * 12 + 8;
    ensureSpace(blockHeight);

    const blockTop = y + 8;
    drawText(exp.role, { x: LEFT + 11, yPos: y, font: 'F2', size: 9.5, color: COLOR.inkPrimary });
    drawText(exp.period, { yPos: y, font: 'F3', size: 8.6, color: COLOR.rose, rightAlignTo: RIGHT });
    y -= 12.5;
    drawLine(`${exp.department}, ${exp.institution}`, {
      x: LEFT + 11,
      font: 'F2',
      size: 8.5,
      step: 12.5,
      color: COLOR.inkSecondary,
    });
    for (const bl of bulletLines) {
      drawLine(bl, { x: LEFT + 14, font: 'F1', size: 8.4, step: 11.8, color: COLOR.inkSecondary });
    }
    const blockBottom = y + 8;
    currentPage.push(
      `1.6 w ${COLOR.rose} RG ${LEFT + 2} ${blockTop.toFixed(1)} m ${LEFT + 2} ${blockBottom.toFixed(1)} l S`
    );
    y -= 7;
  }

  // ===========================================================================
  // 04 · SPONSORED GRANTS & INTELLECTUAL PROPERTY
  // ===========================================================================
  if (input.grants && input.grants.length > 0) {
    drawSectionHeading('04 | Sponsored Grants & Intellectual Property');
    for (const grant of input.grants.slice(0, 3)) {
      const lines = wrapText(`[${grant.code}] ${grant.title} - ${grant.sponsor}`, 76);
      ensureSpace(lines.length * 12 + 6);
      drawText(grant.period, {
        yPos: y,
        font: 'F3',
        size: 8.2,
        color: COLOR.inkMuted,
        rightAlignTo: RIGHT,
      });
      for (let i = 0; i < lines.length; i += 1) {
        drawLine(lines[i], {
          x: LEFT,
          font: i === 0 ? 'F2' : 'F1',
          size: 8.5,
          step: 12,
          color: i === 0 ? COLOR.inkPrimary : COLOR.inkSecondary,
        });
      }
      y -= 3;
    }
  }

  // ===========================================================================
  // 05 · SELECTED ILLUSTRATIVE PUBLICATIONS
  // ===========================================================================
  drawSectionHeading('05 | Selected Illustrative Publications');
  const selectedPubs = input.publications.slice(0, 4);
  for (let idx = 0; idx < selectedPubs.length; idx += 1) {
    const pub = selectedPubs[idx];
    const titleLines = wrapText(`[${idx + 1}] ${pub.title} (${pub.year}).`, 86);
    const venueLines = wrapText(pub.venue, 86);
    ensureSpace((titleLines.length + venueLines.length) * 12 + 6);

    for (let i = 0; i < titleLines.length; i += 1) {
      drawLine(titleLines[i], {
        x: LEFT,
        font: i === 0 ? 'F2' : 'F1',
        size: 8.6,
        step: 11.8,
        color: COLOR.inkPrimary,
      });
    }
    for (const vl of venueLines) {
      drawLine(vl, { x: LEFT + 16, font: 'F4', size: 8.3, step: 11.5, color: COLOR.inkSecondary });
    }
    y -= 3;
  }

  // ===========================================================================
  // 06 · ACADEMIC HONORS & RECOGNITION
  // ===========================================================================
  drawSectionHeading('06 | Academic Honors & Recognition');
  for (const ach of input.achievements.slice(0, 4)) {
    const lines = wrapText(`${ach.title} | ${ach.institution}`, 76);
    ensureSpace(lines.length * 12 + 4);
    drawText(ach.year, {
      yPos: y,
      font: 'F3',
      size: 8.4,
      color: COLOR.amber,
      rightAlignTo: RIGHT,
    });
    for (let i = 0; i < lines.length; i += 1) {
      drawLine(lines[i], {
        x: LEFT,
        font: i === 0 ? 'F2' : 'F1',
        size: 8.5,
        step: 12,
        color: i === 0 ? COLOR.inkPrimary : COLOR.inkSecondary,
      });
    }
    y -= 2;
  }

  // ===========================================================================
  // FOOTER (Matches CvPreviewModal footer)
  // ===========================================================================
  ensureSpace(28);
  y -= 8;
  drawHLine(COLOR.ruleLight, 0.8, 4, 10);
  drawText('Note: Fictional template CV generated for academic portfolio preview.', {
    x: LEFT,
    yPos: y,
    font: 'F3',
    size: 7.8,
    color: COLOR.inkMuted,
  });
  drawText(input.profile.email, {
    yPos: y,
    font: 'F3',
    size: 7.8,
    color: COLOR.inkMuted,
    rightAlignTo: RIGHT,
  });

  // ===========================================================================
  // SERIALIZE MULTI-PAGE PDF-1.4
  // ===========================================================================
  const encoder = new TextEncoder();
  const objects: string[] = [];

  // 1: Catalog, 2: Pages, 3..6: Fonts
  const pageObjNumbers: number[] = [];
  const firstPageObjNum = 7;

  for (let p = 0; p < pages.length; p += 1) {
    pageObjNumbers.push(firstPageObjNum + p * 2);
  }

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjNumbers.map((n) => `${n} 0 R`).join(' ')}] /Count ${pages.length} >>\nendobj\n`
  );
  objects.push('3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>\nendobj\n');
  objects.push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>\nendobj\n');

  for (let p = 0; p < pages.length; p += 1) {
    const pageObjNum = firstPageObjNum + p * 2;
    const contentObjNum = pageObjNum + 1;
    const streamContent = pages[p].join('\n');
    const streamBytes = encoder.encode(streamContent);

    objects.push(
      `${pageObjNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> >> /Contents ${contentObjNum} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentObjNum} 0 obj\n<< /Length ${streamBytes.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
    );
  }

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
