import type { CategoryItem, NavItem, Transaction } from '../types/finance';

export const APP_INFO = {
  name: 'SakuQ',
  subtitle: 'Catatan Keuangan Pribadi',
  avatarUrl: './avatar.jpg',
  pocketsLabel: '2 Kantong',
  pocketsDescription: 'Gabungan Kantong Tunai & Non-Tunai',
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { to: '/', label: 'Dashboard', icon: 'dashboard' },
  { to: '/catat', label: 'Catat', icon: 'add_circle' },
  { to: '/riwayat', label: 'Riwayat', icon: 'receipt_long' },
  { to: '/laporan', label: 'Laporan', icon: 'bar_chart' },
] as const;

export const QUICK_AMOUNTS: readonly number[] = [10000, 25000, 50000, 100000];

export const CATEGORIES: readonly CategoryItem[] = [
  { id: 'makan', label: 'Makan & Minum', icon: 'restaurant', defaultType: 'pengeluaran' },
  { id: 'transportasi', label: 'Transportasi', icon: 'directions_car', defaultType: 'pengeluaran' },
  { id: 'belanja', label: 'Belanja', icon: 'shopping_bag', defaultType: 'pengeluaran' },
  { id: 'tagihan', label: 'Tagihan & Internet', icon: 'receipt', defaultType: 'pengeluaran' },
  { id: 'gaji', label: 'Gaji & Bonus', icon: 'work', defaultType: 'pemasukan' },
  { id: 'freelance', label: 'Freelance & Penjualan', icon: 'menu_book', defaultType: 'pemasukan' },
  { id: 'lainnya', label: 'Lainnya', icon: 'category', defaultType: 'pengeluaran' },
] as const;

export function getCategoryIcon(category: string, type: 'pemasukan' | 'pengeluaran'): string {
  const found = CATEGORIES.find((c) => c.label.toLowerCase() === category.toLowerCase());
  if (found) return found.icon;
  return type === 'pemasukan' ? 'south_west' : 'north_east';
}

function currentMonthDate(day: number): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(Math.min(day, 28)).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const INITIAL_TRANSACTIONS: readonly Omit<Transaction, 'id'>[] = [
  {
    type: 'pengeluaran',
    pocket: 'cash',
    title: 'Makan Siang Warteg',
    amount: 32000,
    date: currentMonthDate(28),
    category: 'Makan & Minum',
    note: 'Nasi ayam + es teh bareng teman kantor',
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
  },
  {
    type: 'pengeluaran',
    pocket: 'non-tunai',
    title: 'Top Up E-Wallet',
    amount: 250000,
    date: currentMonthDate(26),
    category: 'Transportasi',
    note: 'Saldo mingguan buat ojek & kopi pagi',
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    type: 'pemasukan',
    pocket: 'non-tunai',
    title: 'Gaji Bulanan',
    amount: 7000000,
    date: currentMonthDate(25),
    category: 'Gaji & Bonus',
    note: 'Transfer gaji bulanan ke rekening utama',
    createdAt: Date.now() - 1000 * 60 * 60 * 48,
  },
  {
    type: 'pemasukan',
    pocket: 'cash',
    title: 'Jual Buku Bekas',
    amount: 150000,
    date: currentMonthDate(22),
    category: 'Freelance & Penjualan',
    note: 'COD di stasiun, dibayar uang tunai',
    createdAt: Date.now() - 1000 * 60 * 60 * 72,
  },
  {
    type: 'pemasukan',
    pocket: 'cash',
    title: 'Saldo Awal Tunai',
    amount: 1350000,
    date: currentMonthDate(1),
    category: 'Freelance & Penjualan',
    note: 'Uang tunai di dompet awal bulan',
    createdAt: Date.now() - 1000 * 60 * 60 * 240,
  },
  {
    type: 'pengeluaran',
    pocket: 'cash',
    title: 'Belanja Pasar Mingguan',
    amount: 218000,
    date: currentMonthDate(15),
    category: 'Makan & Minum',
    note: 'Sayur, buah, dan bahan dapur',
    createdAt: Date.now() - 1000 * 60 * 60 * 120,
  },
  {
    type: 'pengeluaran',
    pocket: 'non-tunai',
    title: 'Tagihan Listrik & WiFi',
    amount: 850000,
    date: currentMonthDate(10),
    category: 'Tagihan & Internet',
    note: 'Pembayaran PLN token dan internet rumah',
    createdAt: Date.now() - 1000 * 60 * 60 * 180,
  },
  {
    type: 'pengeluaran',
    pocket: 'non-tunai',
    title: 'Belanja Kebutuhan Rumah',
    amount: 1130000,
    date: currentMonthDate(18),
    category: 'Belanja',
    note: 'Supermarket bulanan & perlengkapan rumah',
    createdAt: Date.now() - 1000 * 60 * 60 * 96,
  },
];
