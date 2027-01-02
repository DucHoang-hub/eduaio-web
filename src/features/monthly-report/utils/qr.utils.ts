export const removeVietnameseDiacritics = (value: string): string => {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
};

export const sanitizeAsciiUpper = (value: string): string => {
  return removeVietnameseDiacritics(value)
    .toUpperCase()
    .replace(/[^A-Z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

export const formatMonthLabel = (month: string): string => {
  const [year, monthPart] = month.split('-');
  if (!year || !monthPart) return month;
  return `${monthPart}/${year}`;
};

export const formatVnd = (amount: number): string => {
  const safeAmount = Number.isFinite(amount)
    ? Math.max(0, Math.round(amount))
    : 0;
  return `${safeAmount.toLocaleString('vi-VN')} đ`;
};

export const formatDateTimeVi = (isoString?: string): string => {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const buildTransferNote = (
  month: string,
  studentName: string,
  paymentCode?: string
): string => {
  const monthPart = month.split('-')[1] ?? '';
  const monthCode = monthPart ? `T${monthPart}` : 'THANG';
  const cleanName = sanitizeAsciiUpper(studentName);
  const cleanCode = paymentCode?.trim().toUpperCase() ?? '';
  const base = `HOCPHI ${monthCode} ${cleanName}`.trim();
  const full = cleanCode ? `${cleanCode} ${base}` : base;
  return full.slice(0, 50).trim();
};

export const calculateCrc16Ccitt = (payload: string): string => {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i += 1) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j += 1) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
};

const formatTlv = (id: string, value: string): string => {
  const length = value.length.toString().padStart(2, '0');
  return `${id}${length}${value}`;
};

export interface BuildVietQrParams {
  bankBin: string;
  accountNumber: string;
  amount: number;
  description: string;
}

export const buildVietQrPayload = ({
  bankBin,
  accountNumber,
  amount,
  description,
}: BuildVietQrParams): string => {
  const cleanBin = bankBin.trim();
  const cleanAccount = accountNumber.trim().replace(/\s+/g, '');

  if (!cleanBin || !cleanAccount) {
    return '';
  }

  const normalizedAmount =
    Number.isFinite(amount) && amount > 0 ? Math.round(amount).toString() : '';
  const cleanDescription = sanitizeAsciiUpper(description).slice(0, 50);

  const merchantBeneficiary =
    formatTlv('00', cleanBin) + formatTlv('01', cleanAccount);

  const merchantAccountInfo =
    formatTlv('00', 'A000000727') +
    formatTlv('01', merchantBeneficiary) +
    formatTlv('02', 'QRIBFTTA');

  const segments: string[] = [
    formatTlv('00', '01'),
    formatTlv('01', normalizedAmount ? '12' : '11'),
    formatTlv('38', merchantAccountInfo),
    formatTlv('53', '704'),
  ];

  if (normalizedAmount) {
    segments.push(formatTlv('54', normalizedAmount));
  }

  segments.push(formatTlv('58', 'VN'));

  if (cleanDescription) {
    const additionalData = formatTlv('08', cleanDescription);
    segments.push(formatTlv('62', additionalData));
  }

  const bodyWithoutCrc = `${segments.join('')}6304`;
  const crc = calculateCrc16Ccitt(bodyWithoutCrc);
  return `${bodyWithoutCrc}${crc}`;
};
