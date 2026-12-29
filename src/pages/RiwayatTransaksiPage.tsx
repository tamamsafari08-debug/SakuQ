import { useMemo, useState } from 'react';
import { TransactionCard } from '../components/TransactionCard';
import type { PocketType, Transaction } from '../types/finance';
import { formatDateId } from '../utils/format';

export interface RiwayatTransaksiPageProps {
  readonly transactions: readonly Transaction[];
  readonly onDeleteTransaction: (id: number) => Promise<void>;
}

type PocketFilter = 'all' | PocketType;

export function RiwayatTransaksiPage({
  transactions,
  onDeleteTransaction,
}: RiwayatTransaksiPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [pocketFilter, setPocketFilter] = useState<PocketFilter>('all');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return transactions.filter((tx) => {
      const matchPocket = pocketFilter === 'all' || tx.pocket === pocketFilter;
      const matchQuery =
        !q ||
        tx.title.toLowerCase().includes(q) ||
        tx.note.toLowerCase().includes(q) ||
        tx.category.toLowerCase().includes(q);
      return matchPocket && matchQuery;
    });
  }, [transactions, searchQuery, pocketFilter]);

  const groupedByDate = useMemo(() => {
    const map = new Map<string, Transaction[]>();
    for (const tx of filtered) {
      const existing = map.get(tx.date);
      if (existing) existing.push(tx);
      else map.set(tx.date, [tx]);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div className="flex flex-col gap-gutter-md">
      {/* Search + Filter Row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
        <div className="relative flex-1 max-w-lg flex items-center rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-md py-gutter-sm focus-within:border-light-primary dark:focus-within:border-dark-primary">
          <span
            className="material-symbols-outlined text-title-md text-light-on-surface-variant dark:text-dark-on-surface-variant mr-gutter-sm"
            aria-hidden="true"
          >
            search
          </span>
          <input
            id="history-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul, kategori, atau keterangan..."
            className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:ring-0"
          />
        </div>

        <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Filter riwayat">
          {(
            [
              { value: 'all', label: 'Semua' },
              { value: 'cash', label: 'Kantong Tunai' },
              { value: 'non-tunai', label: 'Non-Tunai' },
            ] as const
          ).map((chip) => {
            const active = pocketFilter === chip.value;
            return (
              <button
                key={chip.value}
                type="button"
                aria-pressed={active}
                onClick={() => setPocketFilter(chip.value)}
                className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped History List */}
      <section aria-label="Daftar mutasi" className="flex flex-col gap-gutter-md">
        {groupedByDate.length === 0 ? (
          <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl text-center">
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Tidak ada transaksi yang cocok dengan pencarian atau filter Anda.
            </p>
          </div>
        ) : (
          groupedByDate.map(([dateKey, items]) => (
            <div key={dateKey} className="flex flex-col gap-gutter-sm">
              <h2 className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {formatDateId(dateKey)}
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
                {items.map((tx) => (
                  <TransactionCard
                    key={tx.id ?? tx.createdAt}
                    transaction={tx}
                    onDelete={onDeleteTransaction}
                  />
                ))}
              </ul>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
