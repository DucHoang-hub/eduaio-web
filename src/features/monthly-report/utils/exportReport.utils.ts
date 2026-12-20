import { HOMEWORK_STATUS_META } from '../constants/monthlyReport.constants';
import type { MonthlyReport } from '../types/monthlyReport.types';
import {
  formatMonthLabel,
  formatVnd,
  removeVietnameseDiacritics,
} from './vietQr.utils';

const CANVAS_WIDTH = 880;
const CARD_PADDING = 44;
const INNER_WIDTH = CANVAS_WIDTH - CARD_PADDING * 2;
const FONT_FAMILY =
  '"Inter", "Segoe UI", system-ui, -apple-system, Roboto, sans-serif';

const escapeHtml = (value: string): string => {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

const toFileSlug = (value: string): string => {
  return removeVietnameseDiacritics(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) => {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
};

const wrapTextLines = (
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] => {
  const content = text.trim();
  if (!content) return [];

  const paragraphs = content.split(/\r?\n/);
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    const words = paragraph.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      lines.push('');
      continue;
    }

    let currentLine = words[0];
    for (let i = 1; i < words.length; i += 1) {
      const candidate = `${currentLine} ${words[i]}`;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
      } else {
        lines.push(currentLine);
        currentLine = words[i];
      }
    }
    lines.push(currentLine);
  }

  return lines;
};

export const exportReportAsPng = (
  report: MonthlyReport,
  qrCanvas: HTMLCanvasElement | null
): boolean => {
  const homeworkMeta = HOMEWORK_STATUS_META[report.homeworkStatus];
  const monthLabel = formatMonthLabel(report.month);

  const algebraText =
    report.algebraComment.trim() || 'Chưa có nhận xét cho phần Đại số.';
  const geometryText =
    report.geometryComment.trim() || 'Chưa có nhận xét cho phần Hình học.';
  const homeworkNoteText =
    report.homeworkNote.trim() || homeworkMeta.defaultNote;

  // Measure wrapped text height first
  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');
  if (!measureCtx) return false;

  measureCtx.font = `400 18px ${FONT_FAMILY}`;
  const textMaxWidth = INNER_WIDTH - 48;
  const algebraLines = wrapTextLines(measureCtx, algebraText, textMaxWidth);
  const geometryLines = wrapTextLines(measureCtx, geometryText, textMaxWidth);
  const homeworkLines = wrapTextLines(
    measureCtx,
    homeworkNoteText,
    textMaxWidth
  );

  const lineHeight = 27;
  const headerHeight = 140;
  const infoHeight = 118;
  const algebraBlockHeight = 52 + algebraLines.length * lineHeight;
  const geometryBlockHeight = 52 + geometryLines.length * lineHeight;
  const homeworkBlockHeight = 56 + homeworkLines.length * lineHeight;
  const sectionTitleHeight = 42;
  const paymentHeight = 240;
  const footerHeight = 68;

  const totalHeight =
    headerHeight +
    32 +
    infoHeight +
    28 +
    sectionTitleHeight +
    algebraBlockHeight +
    14 +
    geometryBlockHeight +
    14 +
    homeworkBlockHeight +
    28 +
    paymentHeight +
    footerHeight;

  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_WIDTH * scale;
  canvas.height = totalHeight * scale;

  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  ctx.scale(scale, scale);

  // Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, CANVAS_WIDTH, totalHeight);

  // Top navy banner
  ctx.fillStyle = '#1A365D';
  ctx.fillRect(0, 0, CANVAS_WIDTH, headerHeight);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = `700 20px ${FONT_FAMILY}`;
  ctx.fillText('EduAIO', CARD_PADDING, 48);

  ctx.fillStyle = '#ffffff';
  ctx.font = `700 26px ${FONT_FAMILY}`;
  ctx.fillText(
    `PHIẾU BÁO CÁO HỌC TẬP & HỌC PHÍ - THÁNG ${monthLabel}`,
    CARD_PADDING,
    98
  );

  let cursorY = headerHeight + 32;

  // Student & Parent info box
  drawRoundedRect(ctx, CARD_PADDING, cursorY, INNER_WIDTH, infoHeight, 12);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const colLeftX = CARD_PADDING + 24;
  const colRightX = CARD_PADDING + INNER_WIDTH / 2 + 12;

  const drawInfoLine = (label: string, value: string, x: number, y: number) => {
    ctx.font = `400 17px ${FONT_FAMILY}`;
    ctx.fillStyle = '#64748b';
    ctx.fillText(label, x, y);
    const labelWidth = ctx.measureText(label).width;
    ctx.font = `600 17px ${FONT_FAMILY}`;
    ctx.fillStyle = '#0f172a';
    ctx.fillText(value, x + labelWidth + 8, y);
  };

  drawInfoLine(
    'Học sinh:',
    `${report.studentName} (${report.studentCode})`,
    colLeftX,
    cursorY + 42
  );
  drawInfoLine('Lớp:', report.className, colRightX, cursorY + 42);
  drawInfoLine(
    'Phụ huynh:',
    `${report.parentName}${report.parentPhone ? ` - ${report.parentPhone}` : ''}`,
    colLeftX,
    cursorY + 84
  );
  drawInfoLine('Giáo viên:', report.teacherName, colRightX, cursorY + 84);

  cursorY += infoHeight + 28;

  // Section heading
  ctx.fillStyle = '#0f172a';
  ctx.font = `700 22px ${FONT_FAMILY}`;
  ctx.fillText('Nhận xét tháng vừa qua', CARD_PADDING, cursorY + 24);
  cursorY += sectionTitleHeight;

  // Review blocks helper
  const drawCommentBlock = (
    title: string,
    lines: string[],
    height: number,
    accentColor: string
  ) => {
    drawRoundedRect(ctx, CARD_PADDING, cursorY, INNER_WIDTH, height, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = accentColor;
    ctx.fillRect(CARD_PADDING, cursorY + 14, 4, height - 28);

    ctx.font = `700 18px ${FONT_FAMILY}`;
    ctx.fillStyle = '#1A365D';
    ctx.fillText(title, CARD_PADDING + 22, cursorY + 34);

    ctx.font = `400 18px ${FONT_FAMILY}`;
    ctx.fillStyle = '#334155';
    lines.forEach((line, index) => {
      ctx.fillText(line, CARD_PADDING + 22, cursorY + 64 + index * lineHeight);
    });

    cursorY += height + 14;
  };

  drawCommentBlock('Phần Đại số', algebraLines, algebraBlockHeight, '#1A365D');
  drawCommentBlock(
    'Phần Hình học',
    geometryLines,
    geometryBlockHeight,
    '#2563eb'
  );

  // Homework status block with badge
  drawRoundedRect(
    ctx,
    CARD_PADDING,
    cursorY,
    INNER_WIDTH,
    homeworkBlockHeight,
    10
  );
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = homeworkMeta.badgeText;
  ctx.fillRect(CARD_PADDING, cursorY + 14, 4, homeworkBlockHeight - 28);

  const hwTitle = 'Bài tập về nhà:';
  ctx.font = `700 18px ${FONT_FAMILY}`;
  ctx.fillStyle = '#1A365D';
  ctx.fillText(hwTitle, CARD_PADDING + 22, cursorY + 34);

  const hwTitleWidth = ctx.measureText(hwTitle).width;
  ctx.font = `600 15px ${FONT_FAMILY}`;
  const badgeTextWidth = ctx.measureText(homeworkMeta.badgeLabel).width;
  const badgeWidth = badgeTextWidth + 24;
  const badgeHeight = 28;
  const badgeX = CARD_PADDING + 22 + hwTitleWidth + 14;
  const badgeY = cursorY + 14;

  drawRoundedRect(ctx, badgeX, badgeY, badgeWidth, badgeHeight, 14);
  ctx.fillStyle = homeworkMeta.badgeBg;
  ctx.fill();
  ctx.strokeStyle = homeworkMeta.badgeBorder;
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = homeworkMeta.badgeText;
  ctx.fillText(homeworkMeta.badgeLabel, badgeX + 12, badgeY + 19);

  ctx.font = `400 18px ${FONT_FAMILY}`;
  ctx.fillStyle = '#334155';
  homeworkLines.forEach((line, index) => {
    ctx.fillText(line, CARD_PADDING + 22, cursorY + 68 + index * lineHeight);
  });

  cursorY += homeworkBlockHeight + 28;

  // Payment & VietQR block
  drawRoundedRect(ctx, CARD_PADDING, cursorY, INNER_WIDTH, paymentHeight, 12);
  ctx.fillStyle = '#f1f5f9';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const qrBoxX = CARD_PADDING + 28;
  const qrBoxY = cursorY + 24;
  const qrBoxSize = 192;

  drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 10);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.stroke();

  if (qrCanvas) {
    ctx.drawImage(qrCanvas, qrBoxX + 14, qrBoxY + 14, 164, 164);
  } else {
    ctx.font = `500 14px ${FONT_FAMILY}`;
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.fillText('Chưa có mã QR', qrBoxX + qrBoxSize / 2, qrBoxY + 100);
    ctx.textAlign = 'left';
  }

  const infoX = qrBoxX + qrBoxSize + 36;
  ctx.font = `700 17px ${FONT_FAMILY}`;
  ctx.fillStyle = '#1A365D';
  ctx.fillText('THÔNG TIN CHUYỂN KHOẢN (VietQR)', infoX, cursorY + 46);

  const paymentRows: Array<{
    label: string;
    value: string;
    highlight?: boolean;
  }> = [
    { label: 'Ngân hàng:', value: report.bankAccount.bankShortName },
    { label: 'Số tài khoản:', value: report.bankAccount.accountNumber },
    { label: 'Chủ tài khoản:', value: report.bankAccount.accountName },
    {
      label: 'Số tiền:',
      value: `${formatVnd(report.tuitionAmount)} (${report.sessionsCount} buổi)`,
      highlight: true,
    },
    { label: 'Nội dung CK:', value: report.transferNote },
  ];

  paymentRows.forEach((row, idx) => {
    const rowY = cursorY + 84 + idx * 32;
    ctx.font = `400 16px ${FONT_FAMILY}`;
    ctx.fillStyle = '#475569';
    ctx.fillText(row.label, infoX, rowY);

    ctx.font = row.highlight
      ? `700 18px ${FONT_FAMILY}`
      : `600 16px ${FONT_FAMILY}`;
    ctx.fillStyle = row.highlight ? '#1A365D' : '#0f172a';
    ctx.fillText(row.value, infoX + 130, rowY);
  });

  cursorY += paymentHeight;

  // Footer
  ctx.font = `400 15px ${FONT_FAMILY}`;
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'center';
  ctx.fillText(
    'Cảm ơn Quý phụ huynh đã tin tưởng và đồng hành cùng con!',
    CANVAS_WIDTH / 2,
    cursorY + 42
  );
  ctx.textAlign = 'left';

  const fileName = `phieu-bao-cao-${report.month}-${toFileSlug(report.studentName)}.png`;
  const link = document.createElement('a');
  link.download = fileName;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return true;
};

export const exportReportAsPdf = (
  report: MonthlyReport,
  qrCanvas: HTMLCanvasElement | null
): boolean => {
  const printWindow = window.open('', '_blank', 'width=860,height=1000');
  if (!printWindow) {
    return false;
  }

  const homeworkMeta = HOMEWORK_STATUS_META[report.homeworkStatus];
  const monthLabel = formatMonthLabel(report.month);
  const qrDataUrl = qrCanvas ? qrCanvas.toDataURL('image/png') : '';

  const html = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <title>Phiếu báo cáo ${escapeHtml(monthLabel)} - ${escapeHtml(report.studentName)}</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 32px;
        font-family: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
        color: #0f172a;
        background: #f1f5f9;
      }
      .sheet {
        max-width: 780px;
        margin: 0 auto;
        background: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid #cbd5e1;
      }
      .banner {
        background: #1A365D;
        color: #ffffff;
        padding: 28px 36px;
      }
      .brand {
        font-size: 16px;
        font-weight: 700;
        opacity: 0.9;
        margin-bottom: 8px;
      }
      .title {
        font-size: 22px;
        font-weight: 700;
        margin: 0;
      }
      .body {
        padding: 28px 36px;
      }
      .info-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px 24px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 10px;
        padding: 18px 20px;
        font-size: 14px;
      }
      .info-item span {
        color: #64748b;
        margin-right: 6px;
      }
      .section-title {
        font-size: 18px;
        font-weight: 700;
        margin: 24px 0 12px;
      }
      .comment-box {
        border: 1px solid #e2e8f0;
        border-left: 4px solid #1A365D;
        border-radius: 8px;
        padding: 14px 18px;
        margin-bottom: 12px;
      }
      .comment-box--geo { border-left-color: #2563eb; }
      .comment-box--hw { border-left-color: ${homeworkMeta.badgeText}; }
      .comment-title {
        font-weight: 700;
        color: #1A365D;
        margin-bottom: 6px;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .comment-text {
        margin: 0;
        font-size: 14px;
        line-height: 1.6;
        color: #334155;
        white-space: pre-wrap;
      }
      .badge {
        display: inline-block;
        padding: 2px 10px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 600;
        background: ${homeworkMeta.badgeBg};
        color: ${homeworkMeta.badgeText};
        border: 1px solid ${homeworkMeta.badgeBorder};
      }
      .payment {
        margin-top: 24px;
        display: flex;
        gap: 24px;
        align-items: center;
        background: #f1f5f9;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        padding: 20px;
      }
      .qr-box {
        width: 168px;
        height: 168px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        padding: 10px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .qr-box img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      .pay-heading {
        font-weight: 700;
        color: #1A365D;
        margin: 0 0 10px;
        font-size: 14px;
      }
      .pay-table {
        border-collapse: collapse;
        font-size: 14px;
      }
      .pay-table td {
        padding: 4px 0;
      }
      .pay-table td:first-child {
        color: #475569;
        width: 125px;
      }
      .pay-table td:last-child {
        font-weight: 600;
      }
      .amount {
        font-size: 16px;
        color: #1A365D;
      }
      .footer {
        text-align: center;
        padding: 16px 36px 26px;
        color: #64748b;
        font-size: 13px;
      }
      @media print {
        body {
          background: #ffffff;
          padding: 0;
        }
        .sheet {
          border: none;
          border-radius: 0;
          max-width: 100%;
        }
      }
    </style>
  </head>
  <body>
    <div class="sheet">
      <div class="banner">
        <div class="brand">EduAIO</div>
        <h1 class="title">PHIẾU BÁO CÁO HỌC TẬP &amp; HỌC PHÍ - THÁNG ${escapeHtml(monthLabel)}</h1>
      </div>
      <div class="body">
        <div class="info-grid">
          <div class="info-item"><span>Học sinh:</span><strong>${escapeHtml(report.studentName)} (${escapeHtml(report.studentCode)})</strong></div>
          <div class="info-item"><span>Lớp:</span><strong>${escapeHtml(report.className)}</strong></div>
          <div class="info-item"><span>Phụ huynh:</span><strong>${escapeHtml(report.parentName)}${report.parentPhone ? ` - ${escapeHtml(report.parentPhone)}` : ''}</strong></div>
          <div class="info-item"><span>Giáo viên:</span><strong>${escapeHtml(report.teacherName)}</strong></div>
        </div>

        <h2 class="section-title">Nhận xét tháng vừa qua</h2>

        <div class="comment-box">
          <div class="comment-title">Phần Đại số</div>
          <p class="comment-text">${escapeHtml(report.algebraComment.trim() || 'Chưa có nhận xét.')}</p>
        </div>

        <div class="comment-box comment-box--geo">
          <div class="comment-title">Phần Hình học</div>
          <p class="comment-text">${escapeHtml(report.geometryComment.trim() || 'Chưa có nhận xét.')}</p>
        </div>

        <div class="comment-box comment-box--hw">
          <div class="comment-title">
            <span>Bài tập về nhà</span>
            <span class="badge">${escapeHtml(homeworkMeta.badgeLabel)}</span>
          </div>
          <p class="comment-text">${escapeHtml(report.homeworkNote.trim() || homeworkMeta.defaultNote)}</p>
        </div>

        <div class="payment">
          <div class="qr-box">
            ${qrDataUrl ? `<img src="${qrDataUrl}" alt="VietQR" />` : '<span>Chưa có mã QR</span>'}
          </div>
          <div>
            <p class="pay-heading">THÔNG TIN CHUYỂN KHOẢN (VietQR)</p>
            <table class="pay-table">
              <tr><td>Ngân hàng:</td><td>${escapeHtml(report.bankAccount.bankShortName)}</td></tr>
              <tr><td>Số tài khoản:</td><td>${escapeHtml(report.bankAccount.accountNumber)}</td></tr>
              <tr><td>Chủ tài khoản:</td><td>${escapeHtml(report.bankAccount.accountName)}</td></tr>
              <tr><td>Số tiền:</td><td class="amount">${escapeHtml(formatVnd(report.tuitionAmount))} (${report.sessionsCount} buổi)</td></tr>
              <tr><td>Nội dung CK:</td><td>${escapeHtml(report.transferNote)}</td></tr>
            </table>
          </div>
        </div>
      </div>
      <div class="footer">Cảm ơn Quý phụ huynh đã tin tưởng và đồng hành cùng con!</div>
    </div>
    <script>
      window.addEventListener('load', function () {
        setTimeout(function () {
          window.focus();
          window.print();
        }, 250);
      });
    </script>
  </body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();

  return true;
};
