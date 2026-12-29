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

export const INITIAL_TRANSACTIONS: readonly Omit<Transaction, 'id'>[] = [
  {
    type: 'pengeluaran',
    pocket: 'cash',
    title: 'Makan Siang Warteg',
    amount: 32000,
    date: '2026-12-29',
    category: 'Makan & Minum',
    note: 'Nasi ayam + es teh bareng teman kantor',
    createdAt: 1798521600000,
  },
  {
    type: 'pengeluaran',
    pocket: 'non-tunai',
    title: 'Top Up E-Wallet',
    amount: 250000,
    date: '2026-12-28',
    category: 'Transportasi',
    note: 'Saldo mingguan buat ojek & kopi pagi',
    createdAt: 1798435200000,
  },
  {
    type: 'pemasukan',
    pocket: 'non-tunai',
    title: 'Gaji Desember',
    amount: 7000000,
    date: '2026-12-25',
    category: 'Gaji & Bonus',
    note: 'Transfer gaji bulanan ke rekening utama',
    createdAt: 1798176000000,
  },
  {
    type: 'pemasukan',
    pocket: 'cash',
    title: 'Jual Buku Bekas',
    amount: 150000,
    date: '2026-12-22',
    category: 'Freelance & Penjualan',
    note: 'COD di stasiun, dibayar uang tunai',
    createdAt: 1797916800000,
  },
  {
    type: 'pemasukan',
    pocket: 'cash',
    title: 'Saldo Awal Tunai',
    amount: 1350000,
    date: '2026-12-01',
    category: 'Freelance & Penjualan',
    note: 'Uang tunai di dompet awal bulan',
    createdAt: 1796102400000,
  },
  {
    type: 'pengeluaran',
    pocket: 'cash',
    title: 'Belanja Pasar Mingguan',
    amount: 218000,
    date: '2026-12-15',
    category: 'Makan & Minum',
    note: 'Sayur, buah, dan bahan dapur',
    createdAt: 1797312000000,
  },
  {
    type: 'pengeluaran',
    pocket: 'non-tunai',
    title: 'Tagihan Listrik & WiFi',
    amount: 850000,
    date: '2026-12-10',
    category: 'Tagihan & Internet',
    note: 'Pembayaran PLN token dan internet rumah',
    createdAt: 1796880000000,
  },
  {
    type: 'pengeluaran',
    pocket: 'non-tunai',
    title: 'Belanja Kebutuhan Rumah',
    amount: 1130000,
    date: '2026-12-18',
    category: 'Belanja',
    note: 'Supermarket bulanan & perlengkapan rumah',
    createdAt: 1797571200000,
  },
];
