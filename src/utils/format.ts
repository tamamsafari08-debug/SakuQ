const MONTHS_SHORT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
] as const;

export function formatDots(value: number | string): string {
  const digits = typeof value === 'number' ? String(Math.round(Math.abs(value))) : value.replace(/\D/g, '');
  if (!digits) return '';
  return Number(digits).toLocaleString('id-ID');
}

export function formatRupiah(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  return `${sign}Rp ${Math.abs(Math.round(amount)).toLocaleString('id-ID')}`;
}

export function formatSignedRupiah(amount: number, type: 'pemasukan' | 'pengeluaran'): string {
  const prefix = type === 'pemasukan' ? '+' : '-';
  return `${prefix}Rp ${Math.abs(Math.round(amount)).toLocaleString('id-ID')}`;
}

export function formatCompactRupiah(amount: number): string {
  const abs = Math.abs(amount);
  if (abs >= 1_000_000_000) {
    return `Rp ${(abs / 1_000_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })}M`;
  }
  if (abs >= 1_000_000) {
    return `Rp ${(abs / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })}jt`;
  }
  if (abs >= 1_000) {
    return `Rp ${(abs / 1_000).toLocaleString('id-ID', { maximumFractionDigits: 0 })}rb`;
  }
  return `Rp ${abs.toLocaleString('id-ID')}`;
}

export function formatDateId(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = Number(parts[0]);
  const monthIdx = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  if (Number.isNaN(year) || Number.isNaN(day) || monthIdx < 0 || monthIdx > 11) {
    return isoDate;
  }
  return `${day} ${MONTHS_SHORT_ID[monthIdx]} ${year}`;
}

export function formatMonthYearId(year: number, monthIndex: number): string {
  const safeIdx = ((monthIndex % 12) + 12) % 12;
  return `${MONTHS_SHORT_ID[safeIdx]} ${year}`;
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMonthKey(year: number, monthIndex: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}`;
}
