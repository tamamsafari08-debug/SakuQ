export type TransactionType = 'pemasukan' | 'pengeluaran';
export type PocketType = 'cash' | 'non-tunai';

export interface Transaction {
  id?: number;
  type: TransactionType;
  pocket: PocketType;
  title: string;
  amount: number;
  date: string; // YYYY-MM-DD
  category: string;
  note: string;
  receiptDataUrl?: string;
  receiptFilename?: string;
  createdAt: number;
}

export interface CategoryItem {
  id: string;
  label: string;
  icon: string;
  defaultType: TransactionType;
}

export interface NavItem {
  to: string;
  label: string;
  icon: string;
}

export interface PocketBalance {
  cash: number;
  nonTunai: number;
  total: number;
}

export interface CategoryBreakdownItem {
  category: string;
  amount: number;
  percentage: number;
}

export interface BackupPayload {
  app: 'SakuQ';
  version: number;
  exportedAt: string;
  transactions: Omit<Transaction, 'id'>[];
}
