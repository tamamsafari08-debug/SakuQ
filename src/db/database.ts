import Dexie, { type Table } from 'dexie';
import { INITIAL_TRANSACTIONS } from '../data/mockData';
import type { BackupPayload, Transaction } from '../types/finance';

interface MetaRecord {
  key: string;
  value: string;
}

class SakuQDatabase extends Dexie {
  transactions!: Table<Transaction, number>;
  meta!: Table<MetaRecord, string>;

  constructor() {
    super('SakuQOfflineDB');
    this.version(1).stores({
      transactions: '++id, date, type, pocket, category, createdAt',
      meta: 'key',
    });
  }
}

export const db = new SakuQDatabase();

let seedPromise: Promise<void> | null = null;

export function ensureDatabaseSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = (async () => {
      const seeded = await db.meta.get('seeded');
      if (!seeded) {
        const count = await db.transactions.count();
        if (count === 0) {
          await db.transactions.bulkAdd(INITIAL_TRANSACTIONS.map((tx) => ({ ...tx })));
        }
        await db.meta.put({ key: 'seeded', value: '1' });
      }
    })();
  }
  return seedPromise;
}

export async function exportBackupJson(): Promise<string> {
  const all = await db.transactions.orderBy('date').reverse().toArray();
  const payload: BackupPayload = {
    app: 'SakuQ',
    version: 1,
    exportedAt: new Date().toISOString(),
    transactions: all.map(({ id: _id, ...rest }) => rest),
  };
  return JSON.stringify(payload, null, 2);
}

export async function importBackupJson(jsonText: string): Promise<number> {
  const parsed = JSON.parse(jsonText) as Partial<BackupPayload>;
  if (!parsed || !Array.isArray(parsed.transactions)) {
    throw new Error('Format file backup tidak valid.');
  }

  const validItems: Omit<Transaction, 'id'>[] = parsed.transactions
    .filter(
      (item): item is Omit<Transaction, 'id'> =>
        Boolean(item) &&
        (item.type === 'pemasukan' || item.type === 'pengeluaran') &&
        (item.pocket === 'cash' || item.pocket === 'non-tunai') &&
        typeof item.title === 'string' &&
        typeof item.amount === 'number' &&
        item.amount > 0 &&
        typeof item.date === 'string'
    )
    .map((item) => ({
      type: item.type,
      pocket: item.pocket,
      title: item.title.trim(),
      amount: Math.round(item.amount),
      date: item.date,
      category: item.category || 'Lainnya',
      note: item.note || '',
      receiptDataUrl: item.receiptDataUrl,
      receiptFilename: item.receiptFilename,
      createdAt: typeof item.createdAt === 'number' ? item.createdAt : Date.now(),
    }));

  await db.transaction('rw', db.transactions, db.meta, async () => {
    await db.transactions.clear();
    if (validItems.length > 0) {
      await db.transactions.bulkAdd(validItems);
    }
    await db.meta.put({ key: 'seeded', value: '1' });
  });

  return validItems.length;
}

export async function exportTransactionsCsv(): Promise<string> {
  const all = await db.transactions.orderBy('date').reverse().toArray();
  const header = ['Tanggal', 'Jenis', 'Kantong', 'Kategori', 'Judul', 'Nominal', 'Keterangan'];
  const escape = (val: string | number) => `"${String(val).replace(/"/g, '""')}"`;
  const rows = all.map((tx) =>
    [
      tx.date,
      tx.type,
      tx.pocket === 'cash' ? 'Tunai' : 'Non-Tunai',
      tx.category,
      tx.title,
      tx.amount,
      tx.note,
    ]
      .map(escape)
      .join(',')
  );
  return [header.join(','), ...rows].join('\n');
}
