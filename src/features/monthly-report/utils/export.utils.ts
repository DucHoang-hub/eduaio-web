import { HOMEWORK_STATUS_META, WEEKDAY_LABELS } from '../constants/mr.const';
import {
  buildCalendarMonthGrid,
  buildVerifiedPaymentSummary,
  isAttendedStatus,
  toIsoDateString,
} from '../helpers/mr.helpers';
import type { MonthlyReport, SessionRecord } from '../types/mr.types';
import {
  formatDateTimeVi,
  formatMonthLabel,
  formatVnd,
  removeVietnameseDiacritics,
} from './qr.utils';

const CANVAS_WIDTH = 960;
const CARD_PADDING = 40;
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

const formatStudentDisplay = (report: MonthlyReport): string => {
  if (report.classType === 'TUTOR' || !report.studentCode) {
    return report.studentName;
  }
  return `${report.studentName} (${report.studentCode})`;
};

export const exportReportAsPng = (
  report: MonthlyReport,
  qrCanvas: HTMLCanvasElement | null
): boolean => {
  const monthLabel = formatMonthLabel(report.month);
  const grid = buildCalendarMonthGrid(report.month);
  const sessionByDate = new Map<string, SessionRecord>();
  (report.homeworkSessions ?? []).forEach(s => {
    sessionByDate.set(s.date, s);
  });

  const algebraText =
    report.algebraComment.trim() || 'Chưa có nhận xét cho phần Đại số.';
  const geometryText =
    report.geometryComment.trim() || 'Chưa có nhận xét cho phần Hình học.';

  // Measure heights first
  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');
  if (!measureCtx) return false;

  measureCtx.font = `400 17px ${FONT_FAMILY}`;
  const textMaxWidth = INNER_WIDTH - 48;
  const algebraLines = wrapTextLines(measureCtx, algebraText, textMaxWidth);
  const geometryLines = wrapTextLines(measureCtx, geometryText, textMaxWidth);

  const lineHeight = 25;
  const headerHeight = 166;
  const sectionTitleHeight = 40;
  const algebraBlockHeight = 52 + algebraLines.length * lineHeight;
  const geometryBlockHeight = 52 + geometryLines.length * lineHeight;

  const calWeeksHeight = grid.weeks.length * 32;
  const calBlockHeight = 56 + 22 + calWeeksHeight + 28;
  const paidBadgeHeight = report.status === 'PAID' ? 38 : 0;
  const paymentHeight = Math.max(236 + paidBadgeHeight, calBlockHeight + 36);
  const footerHeight = 60;

  const totalHeight =
    headerHeight +
    24 +
    sectionTitleHeight +
    algebraBlockHeight +
    12 +
    geometryBlockHeight +
    24 +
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

  // Compact navy header banner WITH metadata grid inside
  ctx.fillStyle = '#1A365D';
  ctx.fillRect(0, 0, CANVAS_WIDTH, headerHeight);

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = `700 16px ${FONT_FAMILY}`;
  ctx.fillText('EduAIO', CANVAS_WIDTH / 2, 34);

  ctx.fillStyle = '#ffffff';
  ctx.font = `700 23px ${FONT_FAMILY}`;
  ctx.fillText(
    `PHIẾU BÁO CÁO HỌC TẬP & HỌC PHÍ - THÁNG ${monthLabel}`,
    CANVAS_WIDTH / 2,
    68
  );
  ctx.textAlign = 'left';

  // Divider inside banner
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CARD_PADDING, 84);
  ctx.lineTo(CANVAS_WIDTH - CARD_PADDING, 84);
  ctx.stroke();

  // Compact 2x2 metadata box inside header
  drawRoundedRect(ctx, CARD_PADDING, 94, INNER_WIDTH, 58, 8);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.fill();

  const colLeftX = CARD_PADDING + 18;
  const colRightX = CARD_PADDING + INNER_WIDTH / 2 + 12;

  const drawHeaderMeta = (
    label: string,
    value: string,
    x: number,
    y: number
  ) => {
    ctx.font = `400 14px ${FONT_FAMILY}`;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.fillText(label, x, y);
    const labelWidth = ctx.measureText(label).width;
    ctx.font = `600 14px ${FONT_FAMILY}`;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(value, x + labelWidth + 6, y);
  };

  drawHeaderMeta('Học sinh:', formatStudentDisplay(report), colLeftX, 117);
  drawHeaderMeta('Lớp:', report.className, colRightX, 117);
  drawHeaderMeta(
    'Phụ huynh:',
    `${report.parentName || 'Chưa cập nhật'}${report.parentPhone ? ` - ${report.parentPhone}` : ''}`,
    colLeftX,
    140
  );
  drawHeaderMeta('Giáo viên:', report.teacherName, colRightX, 140);

  let cursorY = headerHeight + 24;

  // Section heading
  ctx.fillStyle = '#0f172a';
  ctx.font = `700 20px ${FONT_FAMILY}`;
  ctx.fillText('Nhận xét tháng vừa qua', CARD_PADDING, cursorY + 22);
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
    ctx.fillRect(CARD_PADDING, cursorY + 12, 4, height - 24);

    ctx.font = `700 16px ${FONT_FAMILY}`;
    ctx.fillStyle = '#1A365D';
    ctx.fillText(title, CARD_PADDING + 20, cursorY + 30);

    ctx.font = `400 17px ${FONT_FAMILY}`;
    ctx.fillStyle = '#334155';
    lines.forEach((line, index) => {
      ctx.fillText(line, CARD_PADDING + 20, cursorY + 58 + index * lineHeight);
    });

    cursorY += height + 12;
  };

  drawCommentBlock('Phần Đại số', algebraLines, algebraBlockHeight, '#1A365D');
  drawCommentBlock(
    'Phần Hình học',
    geometryLines,
    geometryBlockHeight,
    '#2563eb'
  );

  cursorY += 12;

  // Payment, VietQR & Mini Calendar block
  drawRoundedRect(ctx, CARD_PADDING, cursorY, INNER_WIDTH, paymentHeight, 12);
  ctx.fillStyle = '#f1f5f9';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Left: QR Box (or locked green stamp on PAID reports)
  const qrBoxX = CARD_PADDING + 20;
  const qrBoxY = cursorY + 20;
  const qrBoxSize = 196;

  if (report.status === 'PAID') {
    drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 10);
    ctx.fillStyle = '#dcfce7';
    ctx.fill();
    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#15803d';
    ctx.font = `700 16px ${FONT_FAMILY}`;
    ctx.fillText(
      'ĐÃ THANH TOÁN',
      qrBoxX + qrBoxSize / 2,
      qrBoxY + qrBoxSize / 2 - 6
    );
    ctx.font = `600 12px ${FONT_FAMILY}`;
    ctx.fillText(
      'MÃ QR ĐÃ KHÓA',
      qrBoxX + qrBoxSize / 2,
      qrBoxY + qrBoxSize / 2 + 16
    );
    ctx.textAlign = 'left';
  } else {
    drawRoundedRect(ctx, qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 10);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.stroke();

    if (qrCanvas) {
      ctx.drawImage(qrCanvas, qrBoxX + 8, qrBoxY + 8, 180, 180);
    } else {
      ctx.font = `500 13px ${FONT_FAMILY}`;
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'center';
      ctx.fillText(
        'Chưa có mã QR',
        qrBoxX + qrBoxSize / 2,
        qrBoxY + qrBoxSize / 2 + 4
      );
      ctx.textAlign = 'left';
    }
  }

  // Right calendar geometry (calculated early so middle info column fits strictly)
  const calWidth = 264;
  const calX = CARD_PADDING + INNER_WIDTH - calWidth - 18;
  const calY = cursorY + 18;
  const calInnerHeight = paymentHeight - 36;

  // Middle: Payment Details
  const infoX = qrBoxX + qrBoxSize + 22;
  const infoMaxWidth = Math.max(120, calX - 18 - infoX);
  ctx.font = `700 14px ${FONT_FAMILY}`;
  ctx.fillStyle = '#1A365D';
  ctx.fillText('THÔNG TIN HỌC PHÍ & VietQR', infoX, cursorY + 34, infoMaxWidth);

  const paymentRows: Array<{
    label: string;
    value: string;
    highlight?: boolean;
  }> = [
    { label: 'Ngân hàng:', value: report.bankAccount.bankShortName || '—' },
    { label: 'STK:', value: report.bankAccount.accountNumber || '—' },
    { label: 'Chủ TK:', value: report.bankAccount.accountName || '—' },
    {
      label: 'Số tiền:',
      value: `${formatVnd(report.tuitionAmount)} (${report.sessionsCount} buổi)`,
      highlight: true,
    },
    { label: 'Nội dung:', value: report.transferNote || '—' },
  ];

  paymentRows.forEach((row, idx) => {
    const rY = cursorY + 64 + idx * 28;
    ctx.font = `400 13px ${FONT_FAMILY}`;
    ctx.fillStyle = '#475569';
    ctx.fillText(row.label, infoX, rY);

    ctx.font = row.highlight
      ? `700 15px ${FONT_FAMILY}`
      : `600 13px ${FONT_FAMILY}`;
    ctx.fillStyle = row.highlight ? '#1A365D' : '#0f172a';
    ctx.fillText(row.value, infoX + 76, rY, Math.max(80, infoMaxWidth - 76));
  });

  if (report.status === 'PAID') {
    const badgeY = cursorY + 202;
    const verifiedText = buildVerifiedPaymentSummary({
      paymentMethod: report.paymentMethod,
      transactionRef: report.transactionRef,
    });
    const paidAtText = report.paidAt
      ? ` • ${formatDateTimeVi(report.paidAt)}`
      : '';
    const paidAmtText =
      report.paidAmount !== undefined && report.paidAmount > 0
        ? ` • ${formatVnd(report.paidAmount)}`
        : '';
    const fullBadge = `${verifiedText}${paidAmtText}${paidAtText}`;

    ctx.font = `600 12px ${FONT_FAMILY}`;
    const badgeW = Math.min(
      infoMaxWidth,
      ctx.measureText(fullBadge).width + 20
    );
    drawRoundedRect(ctx, infoX, badgeY, badgeW, 28, 6);
    ctx.fillStyle = '#dcfce7';
    ctx.fill();
    ctx.strokeStyle = '#16a34a';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#15803d';
    ctx.fillText(fullBadge, infoX + 10, badgeY + 18, badgeW - 20);
  }

  // Right: Mini 7-column monthly attendance & homework calendar
  drawRoundedRect(ctx, calX, calY, calWidth, calInnerHeight, 10);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.font = `700 12px ${FONT_FAMILY}`;
  ctx.fillStyle = '#1A365D';
  ctx.textAlign = 'center';
  ctx.fillText(`Lịch học tháng ${monthLabel}`, calX + calWidth / 2, calY + 20);

  const cellW = (calWidth - 16) / 7;
  const gridStartX = calX + 8;
  WEEKDAY_LABELS.forEach((label, colIdx) => {
    ctx.font = `600 10px ${FONT_FAMILY}`;
    ctx.fillStyle = '#64748b';
    ctx.fillText(label, gridStartX + colIdx * cellW + cellW / 2, calY + 40);
  });

  grid.weeks.forEach((week, rowIdx) => {
    const centerY = calY + 60 + rowIdx * 32;
    week.forEach((day, colIdx) => {
      if (!day) return;
      const centerX = gridStartX + colIdx * cellW + cellW / 2;
      const dateStr = toIsoDateString(grid.year, grid.monthIndex, day);
      const session = sessionByDate.get(dateStr);

      if (session) {
        if (isAttendedStatus(session.attendanceStatus)) {
          const meta = HOMEWORK_STATUS_META[session.homeworkStatus];
          ctx.beginPath();
          ctx.arc(centerX, centerY, 12, 0, Math.PI * 2);
          ctx.fillStyle = meta.badgeBg;
          ctx.fill();
          ctx.strokeStyle = meta.badgeBorder;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.font = `700 11px ${FONT_FAMILY}`;
          ctx.fillStyle = meta.badgeText;
          ctx.fillText(String(day), centerX, centerY + 4);
        } else {
          ctx.save();
          ctx.beginPath();
          ctx.setLineDash([3, 2]);
          ctx.arc(centerX, centerY, 12, 0, Math.PI * 2);
          ctx.fillStyle = '#f8fafc';
          ctx.fill();
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 1.2;
          ctx.stroke();
          ctx.restore();

          ctx.font = `500 11px ${FONT_FAMILY}`;
          ctx.fillStyle = '#64748b';
          ctx.fillText(String(day), centerX, centerY + 4);
        }
      } else {
        ctx.font = `400 11px ${FONT_FAMILY}`;
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(String(day), centerX, centerY + 4);
      }
    });
  });

  // Compact 3-tone legend inside calendar card
  const legendY = calY + calInnerHeight - 12;
  ctx.textAlign = 'left';
  ctx.font = `500 11px ${FONT_FAMILY}`;
  const legendItems: Array<{ color: string; border: string; label: string }> = [
    { color: '#dcfce7', border: '#16a34a', label: 'Đủ' },
    { color: '#fef9c3', border: '#ca8a04', label: 'Thiếu' },
    { color: '#fee2e2', border: '#dc2626', label: 'Chưa làm' },
  ];
  const legendGap = 18;
  const totalLegendWidth = legendItems.reduce(
    (sum, item, idx) =>
      sum + 14 + ctx.measureText(item.label).width + (idx > 0 ? legendGap : 0),
    0
  );
  let lx = calX + (calWidth - totalLegendWidth) / 2;
  legendItems.forEach(item => {
    ctx.beginPath();
    ctx.arc(lx + 5, legendY - 4, 5, 0, Math.PI * 2);
    ctx.fillStyle = item.color;
    ctx.fill();
    ctx.strokeStyle = item.border;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.fillText(item.label, lx + 14, legendY);
    lx += 14 + ctx.measureText(item.label).width + legendGap;
  });

  cursorY += paymentHeight;

  // Footer
  ctx.font = `400 14px ${FONT_FAMILY}`;
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'center';
  ctx.fillText(
    'Cảm ơn Quý phụ huynh đã tin tưởng và đồng hành cùng con!',
    CANVAS_WIDTH / 2,
    cursorY + 36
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

const renderCalendarHtmlTable = (
  month: string,
  sessions: SessionRecord[]
): string => {
  const grid = buildCalendarMonthGrid(month);
  const map = new Map<string, SessionRecord>();
  sessions.forEach(s => map.set(s.date, s));

  const headRow = WEEKDAY_LABELS.map(label => `<th>${label}</th>`).join('');
  const bodyRows = grid.weeks
    .map(week => {
      const cells = week
        .map(day => {
          if (!day) return '<td></td>';
          const dateStr = toIsoDateString(grid.year, grid.monthIndex, day);
          const session = map.get(dateStr);
          if (!session) return `<td><span class="cal-day">${day}</span></td>`;
          if (isAttendedStatus(session.attendanceStatus)) {
            const meta = HOMEWORK_STATUS_META[session.homeworkStatus];
            return `<td><span class="cal-day cal-day--circle" style="background:${meta.badgeBg};border-color:${meta.badgeBorder};color:${meta.badgeText};">${day}</span></td>`;
          }
          return `<td><span class="cal-day cal-day--absent">${day}</span></td>`;
        })
        .join('');
      return `<tr>${cells}</tr>`;
    })
    .join('');

  return `
    <div class="mini-cal">
      <div class="mini-cal__title">Lịch học tháng ${escapeHtml(formatMonthLabel(month))}</div>
      <table class="mini-cal__table">
        <thead><tr>${headRow}</tr></thead>
        <tbody>${bodyRows}</tbody>
      </table>
      <div class="mini-cal__legend">
        <span><i style="background:#dcfce7;border-color:#16a34a;"></i> Đủ</span>
        <span><i style="background:#fef9c3;border-color:#ca8a04;"></i> Làm thiếu</span>
        <span><i style="background:#fee2e2;border-color:#dc2626;"></i> Chưa làm</span>
      </div>
    </div>
  `;
};

export const exportReportAsPdf = (
  report: MonthlyReport,
  qrCanvas: HTMLCanvasElement | null
): boolean => {
  const printWindow = window.open('', '_blank', 'width=980,height=1020');
  if (!printWindow) {
    return false;
  }

  const monthLabel = formatMonthLabel(report.month);
  const isPaid = report.status === 'PAID';
  const qrDataUrl = !isPaid && qrCanvas ? qrCanvas.toDataURL('image/png') : '';
  const qrBoxHtml = isPaid
    ? `<div class="qr-box qr-box--locked"><div class="qr-locked-title">ĐÃ THANH TOÁN</div><div class="qr-locked-sub">MÃ QR ĐÃ KHÓA</div></div>`
    : `<div class="qr-box">${
        qrDataUrl
          ? `<img src="${qrDataUrl}" alt="VietQR" />`
          : '<span>Chưa có mã QR</span>'
      }</div>`;

  const paidBadgeHtml =
    report.status === 'PAID'
      ? `<div class="paid-badge">${escapeHtml(
          buildVerifiedPaymentSummary({
            paymentMethod: report.paymentMethod,
            transactionRef: report.transactionRef,
          })
        )}${report.paidAmount ? ` • ${escapeHtml(formatVnd(report.paidAmount))}` : ''}${
          report.paidAt
            ? ` • ${escapeHtml(formatDateTimeVi(report.paidAt))}`
            : ''
        }</div>`
      : '';

  const html = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <title>Phiếu báo cáo ${escapeHtml(monthLabel)} - ${escapeHtml(report.studentName)}</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        padding: 28px;
        font-family: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
        color: #0f172a;
        background: #f1f5f9;
      }
      .sheet {
        max-width: 900px;
        margin: 0 auto;
        background: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        border: 1px solid #cbd5e1;
      }
      .banner {
        background: linear-gradient(135deg, #1a365d 0%, #244b7f 100%);
        color: #ffffff;
        padding: 20px 28px;
      }
      .brand {
        font-size: 14px;
        font-weight: 700;
        opacity: 0.9;
        margin-bottom: 4px;
        text-align: center;
      }
      .title {
        font-size: 20px;
        font-weight: 700;
        margin: 0 0 14px;
        text-align: center;
      }
      .banner-meta {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px 20px;
        background: rgba(255, 255, 255, 0.12);
        border: 1px solid rgba(255, 255, 255, 0.16);
        border-radius: 8px;
        padding: 10px 14px;
        font-size: 13px;
      }
      .banner-meta span {
        color: rgba(255, 255, 255, 0.78);
        margin-right: 6px;
      }
      .body {
        padding: 22px 28px;
      }
      .section-title {
        font-size: 16px;
        font-weight: 700;
        margin: 0 0 10px;
      }
      .comment-box {
        border: 1px solid #e2e8f0;
        border-left: 4px solid #1A365D;
        border-radius: 8px;
        padding: 12px 16px;
        margin-bottom: 10px;
      }
      .comment-box--geo { border-left-color: #2563eb; }
      .comment-title {
        font-weight: 700;
        color: #1A365D;
        margin-bottom: 6px;
        font-size: 14px;
      }
      .comment-text {
        margin: 0;
        font-size: 13px;
        line-height: 1.55;
        color: #334155;
        white-space: pre-wrap;
      }
      .payment {
        margin-top: 18px;
        display: grid;
        grid-template-columns: 192px 1fr 248px;
        gap: 16px;
        align-items: start;
        background: #f1f5f9;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        padding: 16px;
      }
      .qr-box {
        width: 192px;
        height: 192px;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        padding: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .qr-box img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      .qr-box--locked {
        flex-direction: column;
        gap: 6px;
        background: #dcfce7;
        border: 2px solid #16a34a;
        color: #15803d;
        text-align: center;
      }
      .qr-locked-title {
        font-size: 14px;
        font-weight: 700;
        letter-spacing: 0.3px;
      }
      .qr-locked-sub {
        font-size: 11px;
        font-weight: 600;
      }
      .pay-heading {
        font-weight: 700;
        color: #1A365D;
        margin: 0 0 8px;
        font-size: 12px;
      }
      .pay-table {
        border-collapse: collapse;
        font-size: 12px;
        width: 100%;
      }
      .pay-table td {
        padding: 3px 0;
        vertical-align: top;
      }
      .pay-table td:first-child {
        color: #475569;
        width: 82px;
      }
      .pay-table td:last-child {
        font-weight: 600;
      }
      .amount {
        font-size: 14px;
        color: #1A365D;
      }
      .paid-badge {
        display: inline-block;
        margin-top: 8px;
        padding: 4px 10px;
        border-radius: 6px;
        background: #dcfce7;
        border: 1px solid #16a34a;
        color: #15803d;
        font-size: 11px;
        font-weight: 600;
      }
      .mini-cal {
        background: #ffffff;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        padding: 10px 8px;
      }
      .mini-cal__title {
        text-align: center;
        font-size: 11px;
        font-weight: 700;
        color: #1A365D;
        margin-bottom: 6px;
      }
      .mini-cal__table {
        width: 100%;
        border-collapse: collapse;
        text-align: center;
      }
      .mini-cal__table th {
        font-size: 10px;
        color: #64748b;
        padding-bottom: 4px;
      }
      .mini-cal__table td {
        height: 24px;
      }
      .cal-day {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        border-radius: 999px;
        font-size: 10px;
        color: #94a3b8;
      }
      .cal-day--circle {
        border: 1.5px solid;
        font-weight: 700;
      }
      .cal-day--absent {
        border: 1.2px dashed #94a3b8;
        background: #f8fafc;
        color: #64748b;
      }
      .mini-cal__legend {
        display: flex;
        justify-content: center;
        gap: 8px;
        margin-top: 6px;
        font-size: 10px;
        color: #475569;
        white-space: nowrap;
      }
      .mini-cal__legend i {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 999px;
        border: 1px solid;
        vertical-align: middle;
        margin-right: 3px;
      }
      .footer {
        text-align: center;
        padding: 12px 28px 22px;
        color: #64748b;
        font-size: 12px;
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
        <div class="banner-meta">
          <div><span>Học sinh:</span><strong>${escapeHtml(formatStudentDisplay(report))}</strong></div>
          <div><span>Lớp:</span><strong>${escapeHtml(report.className)}</strong></div>
          <div><span>Phụ huynh:</span><strong>${escapeHtml(report.parentName || 'Chưa cập nhật')}${report.parentPhone ? ` - ${escapeHtml(report.parentPhone)}` : ''}</strong></div>
          <div><span>Giáo viên:</span><strong>${escapeHtml(report.teacherName)}</strong></div>
        </div>
      </div>
      <div class="body">
        <h2 class="section-title">Nhận xét tháng vừa qua</h2>

        <div class="comment-box">
          <div class="comment-title">Phần Đại số</div>
          <p class="comment-text">${escapeHtml(report.algebraComment.trim() || 'Chưa có nhận xét.')}</p>
        </div>

        <div class="comment-box comment-box--geo">
          <div class="comment-title">Phần Hình học</div>
          <p class="comment-text">${escapeHtml(report.geometryComment.trim() || 'Chưa có nhận xét.')}</p>
        </div>

        <div class="payment">
          ${qrBoxHtml}
          <div>
            <p class="pay-heading">THÔNG TIN CHUYỂN KHOẢN (VietQR)</p>
            <table class="pay-table">
              <tr><td>Ngân hàng:</td><td>${escapeHtml(report.bankAccount.bankShortName || '—')}</td></tr>
              <tr><td>Số tài khoản:</td><td>${escapeHtml(report.bankAccount.accountNumber || '—')}</td></tr>
              <tr><td>Chủ tài khoản:</td><td>${escapeHtml(report.bankAccount.accountName || '—')}</td></tr>
              <tr><td>Số tiền:</td><td class="amount">${escapeHtml(formatVnd(report.tuitionAmount))} (${report.sessionsCount} buổi)</td></tr>
              <tr><td>Nội dung CK:</td><td>${escapeHtml(report.transferNote || '—')}</td></tr>
            </table>
            ${paidBadgeHtml}
          </div>
          ${renderCalendarHtmlTable(report.month, report.homeworkSessions ?? [])}
        </div>
      </div>
      <div class="footer">Cảm ơn Quý phụ huynh đã tin tưởng và đồng hành cùng con!</div>
    </div>
  </body>
</html>`;

  printWindow.document.open();
  printWindow.document.write(html);
  printWindow.document.close();

  const triggerPrint = () => {
    try {
      printWindow.focus();
      printWindow.print();
    } catch {
      // Ignore cross-origin/closed window edge cases
    }
  };
  printWindow.addEventListener('load', () => setTimeout(triggerPrint, 250));
  setTimeout(triggerPrint, 600);

  return true;
};
