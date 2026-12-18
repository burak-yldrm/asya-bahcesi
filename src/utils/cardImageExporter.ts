import { PERSONALIZE } from '../config/personalize';
import type { ActiveTheme } from './themeUtils';

export interface ExportCardPayload {
  kicker: string;
  title: string;
  body: string;
  footerQuote?: string;
  dateLabel?: string;
  accentHex?: string;
  theme: ActiveTheme;
  filename: string;
}

interface Palette {
  bgTop: string;
  bgBottom: string;
  cardBg: string;
  inkPrimary: string;
  inkSecondary: string;
  inkMuted: string;
  border: string;
  accent: string;
}

function getExportPalette(theme: ActiveTheme, accentHex?: string): Palette {
  if (theme === 'night') {
    return {
      bgTop: '#101716',
      bgBottom: '#182422',
      cardBg: '#16211F',
      inkPrimary: '#EEF3EF',
      inkSecondary: '#C2CFC8',
      inkMuted: '#8D9F97',
      border: 'rgba(216, 154, 166, 0.34)',
      accent: accentHex || '#D89AA6',
    };
  }
  if (theme === 'evening') {
    return {
      bgTop: '#21181C',
      bgBottom: '#2E2026',
      cardBg: '#2B1F24',
      inkPrimary: '#F7EFE8',
      inkSecondary: '#D8C7C0',
      inkMuted: '#A8948D',
      border: 'rgba(224, 156, 168, 0.36)',
      accent: accentHex || '#E09CA8',
    };
  }
  return {
    bgTop: '#FAF6F0',
    bgBottom: '#F3EAE2',
    cardBg: '#FFFDF9',
    inkPrimary: '#263129',
    inkSecondary: '#536056',
    inkMuted: '#7A857C',
    border: 'rgba(189, 119, 130, 0.34)',
    accent: accentHex || '#BD7782',
  };
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawFloralCornerAccent(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  flipX: number,
  flipY: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX, flipY);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.35;

  // Delicate botanical stem & petals
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(38, 12, 68, 56);
  ctx.stroke();

  const petals = [
    [22, 16, 14, 7, 0.45],
    [42, 30, 15, 7, 0.72],
    [58, 46, 12, 6, 0.95],
  ];
  for (const [px, py, rx, ry, rot] of petals) {
    ctx.beginPath();
    ctx.ellipse(px, py, rx, ry, rot, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Ruh hali kartı veya Sevgi Kavanozu notunu 1080×1350 yüksek çözünürlüklü
 * botanik PNG görseline dönüştürür (telefon galerisi / paylaşım için ideal 4:5 oran).
 */
export function renderBotanicalCardToDataUrl(payload: ExportCardPayload): string {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const p = getExportPalette(payload.theme, payload.accentHex);

  // Soft gradient parchment backdrop
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, p.bgTop);
  bg.addColorStop(1, p.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Ambient soft glows
  const glow1 = ctx.createRadialGradient(180, 180, 10, 180, 180, 420);
  glow1.addColorStop(0, 'rgba(189, 119, 130, 0.14)');
  glow1.addColorStop(1, 'rgba(189, 119, 130, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);

  // Inner stationery card
  const pad = 74;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;
  ctx.save();
  ctx.fillStyle = p.cardBg;
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pad, pad, cardW, cardH, 42);
  ctx.fill();
  ctx.stroke();

  // Inner hairline botanical frame
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.roundRect(pad + 22, pad + 22, cardW - 44, cardH - 44, 30);
  ctx.stroke();
  ctx.restore();

  // Four subtle botanical corner ornaments
  drawFloralCornerAccent(ctx, pad + 42, pad + 42, p.accent, 1, 1);
  drawFloralCornerAccent(ctx, width - pad - 42, pad + 42, p.accent, -1, 1);
  drawFloralCornerAccent(ctx, pad + 42, height - pad - 42, p.accent, 1, -1);
  drawFloralCornerAccent(ctx, width - pad - 42, height - pad - 42, p.accent, -1, -1);

  const centerX = width / 2;
  ctx.textAlign = 'center';

  // Top kicker
  ctx.fillStyle = p.accent;
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(payload.kicker.toUpperCase(), centerX, 225);

  if (payload.dateLabel) {
    ctx.fillStyle = p.inkMuted;
    ctx.font = '400 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(payload.dateLabel, centerX, 268);
  }

  // Poetic title
  ctx.fillStyle = p.inkPrimary;
  ctx.font = '600 62px "Cormorant Garamond", Georgia, serif';
  const titleLines = wrapLines(ctx, payload.title, cardW - 180);
  let y = 375;
  for (const line of titleLines) {
    ctx.fillText(line, centerX, y);
    y += 74;
  }

  // Delicate divider
  y += 14;
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(centerX - 110, y);
  ctx.lineTo(centerX - 18, y);
  ctx.moveTo(centerX + 18, y);
  ctx.lineTo(centerX + 110, y);
  ctx.stroke();
  ctx.fillStyle = p.accent;
  ctx.beginPath();
  ctx.arc(centerX, y, 5, 0, Math.PI * 2);
  ctx.fill();

  // Main message body
  y += 74;
  ctx.fillStyle = p.inkSecondary;
  ctx.font = '400 32px "Plus Jakarta Sans", sans-serif';
  const bodyLines = wrapLines(ctx, payload.body, cardW - 180);
  for (const line of bodyLines.slice(0, 10)) {
    ctx.fillText(line, centerX, y);
    y += 50;
  }

  // Optional italic footer affirmation / quote
  if (payload.footerQuote) {
    y = Math.max(y + 52, 995);
    ctx.fillStyle = p.inkPrimary;
    ctx.font = 'italic 500 38px "Cormorant Garamond", Georgia, serif';
    const quoteLines = wrapLines(ctx, `“${payload.footerQuote}”`, cardW - 200);
    for (const line of quoteLines.slice(0, 3)) {
      ctx.fillText(line, centerX, y);
      y += 48;
    }
  }

  // Signature footer
  ctx.fillStyle = p.inkMuted;
  ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${PERSONALIZE.gardenTitle}  ·  ${PERSONALIZE.partnerName} için`, centerX, height - 135);

  return canvas.toDataURL('image/png');
}

export function downloadBotanicalCardPng(payload: ExportCardPayload): boolean {
  try {
    const dataUrl = renderBotanicalCardToDataUrl(payload);
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = payload.filename.endsWith('.png')
      ? payload.filename
      : `${payload.filename}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch {
    return false;
  }
}
