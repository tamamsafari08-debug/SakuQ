import { useMemo, useState } from 'react';
import { PocketDonutChart } from '../components/PocketDonutChart';
import { QuickAddModal } from '../components/QuickAddModal';
import { TransactionCard } from '../components/TransactionCard';
import { computeMonthlySummary, type NewTransactionInput } from '../hooks/useTransactions';
import type { PocketBalance, PocketType, Transaction, TransactionType } from '../types/finance';
import { formatDots, formatRupiah } from '../utils/format';

export interface LaporanBulananPageProps {
  readonly transactions: readonly Transaction[];
  readonly balances: PocketBalance;
  readonly selectedYear: number;
  readonly selectedMonth: number;
  readonly onAddTransaction: (input: NewTransactionInput) => Promise<unknown>;
  readonly onDeleteTransaction: (id: number) => Promise<void>;
}

const BAR_COLORS = [
  'bg-light-primary dark:bg-dark-primary',
  'bg-sage-500 dark:bg-dark-secondary',
  'bg-light-secondary dark:bg-sage-500',
  'bg-light-tertiary dark:bg-dark-tertiary',
] as const;

export function LaporanBulananPage({
  transactions,
  balances,
  selectedYear,
  selectedMonth,
  onAddTransaction,
  onDeleteTransaction,
}: LaporanBulananPageProps) {
  const [activeTab, setActiveTab] = useState<TransactionType>('pengeluaran');
  const [activePocket, setActivePocket] = useState<'all' | PocketType>('all');
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  const summary = useMemo(
    () => computeMonthlySummary(transactions, selectedYear, selectedMonth),
    [transactions, selectedYear, selectedMonth]
  );

  const breakdown = useMemo(
    () => summary.buildBreakdown(activeTab, activePocket),
    [summary, activeTab, activePocket]
  );

  const breakdownTotal = useMemo(
    () => breakdown.reduce((acc, item) => acc + item.amount, 0),
    [breakdown]
  );

  const filteredTransactions = useMemo(
    () =>
      summary.monthly.filter(
        (tx) => activePocket === 'all' || tx.pocket === activePocket
      ),
    [summary.monthly, activePocket]
  );

  return (
    <div className="flex flex-col gap-gutter-lg pb-16">
      {/* Top Grid: Pocket Comparison + Donut Chart */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
        <section
          aria-labelledby="pockets-heading"
          className="md:col-span-7 flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2
              id="pockets-heading"
              className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
            >
              Saldo &amp; Arus per Kantong
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              2 Kantong Aktif
            </span>
          </div>

          <div className="grid grid-cols-2 items-stretch gap-gutter-sm">
            {/* Tunai */}
            <article className="h-full rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                >
                  payments
                </span>
                <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Tunai
                </h3>
              </header>
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Sisa saldo
                </p>
                <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {formatRupiah(balances.cash)}
                </p>
              </div>
              <div className="pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Masuk
                  </span>
                  <span className="font-label text-label-sm text-light-income dark:text-dark-income tabular-nums">
                    +{formatDots(summary.cashIn) || '0'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Keluar
                  </span>
                  <span className="font-label text-label-sm text-light-expense dark:text-dark-expense tabular-nums">
                    -{formatDots(summary.cashOut) || '0'}
                  </span>
                </div>
              </div>
            </article>

            {/* Non-Tunai */}
            <article className="h-full rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center gap-gutter-xs">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                >
                  account_balance_wallet
                </span>
                <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Non-Tunai
                </h3>
              </header>
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Sisa saldo
                </p>
                <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {formatRupiah(balances.nonTunai)}
                </p>
              </div>
              <div className="pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Masuk
                  </span>
                  <span className="font-label text-label-sm text-light-income dark:text-dark-income tabular-nums">
                    +{formatDots(summary.nonTunaiIn) || '0'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Keluar
                  </span>
                  <span className="font-label text-label-sm text-light-expense dark:text-dark-expense tabular-nums">
                    -{formatDots(summary.nonTunaiOut) || '0'}
                  </span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section aria-label="Grafik proporsi bulan ini" className="md:col-span-5">
          <PocketDonutChart
            title="Grafik Tunai & Non-Tunai"
            subtitle="Proporsi pengeluaran bulan ini"
            centerLabel="Total Keluar"
            cashExpense={summary.cashOut}
            nonTunaiExpense={summary.nonTunaiOut}
            size="md"
          />
        </section>
      </div>

      {/* Tabs & Filter Chips + Category Breakdown */}
      <section aria-labelledby="breakdown-heading" className="flex flex-col gap-gutter-md">
        <h2
          id="breakdown-heading"
          className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
        >
          Rincian Arus Kas
        </h2>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-md">
          <div
            role="tablist"
            aria-label="Jenis arus kas"
            className="grid grid-cols-2 p-gutter-xs rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high gap-gutter-xs md:w-80"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pengeluaran'}
              onClick={() => setActiveTab('pengeluaran')}
              className={`py-gutter-sm px-gutter-md rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                activeTab === 'pengeluaran'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              Pengeluaran
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'pemasukan'}
              onClick={() => setActiveTab('pemasukan')}
              className={`py-gutter-sm px-gutter-md rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                activeTab === 'pemasukan'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              Pemasukan
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter kantong">
            {(
              [
                { value: 'all', label: 'Semua Kantong' },
                { value: 'cash', label: 'Kantong Tunai' },
                { value: 'non-tunai', label: 'Kantong Non-Tunai' },
              ] as const
            ).map((chip) => {
              const active = activePocket === chip.value;
              return (
                <button
                  key={chip.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActivePocket(chip.value)}
                  className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change ${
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

        {/* Category Breakdown Card */}
        <article className="w-full rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between gap-gutter-sm">
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              {activeTab === 'pengeluaran' ? 'Proporsi Pengeluaran' : 'Sumber Pemasukan'}
            </h3>
            <span
              className={`font-label text-label-md tabular-nums ${
                activeTab === 'pengeluaran'
                  ? 'text-light-expense dark:text-dark-expense'
                  : 'text-light-income dark:text-dark-income'
              }`}
            >
              {activeTab === 'pengeluaran' ? '-' : '+'}
              {formatRupiah(breakdownTotal)}
            </span>
          </header>

          {breakdown.length === 0 ? (
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant py-gutter-sm">
              Belum ada data {activeTab} pada bulan dan filter ini.
            </p>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {breakdown.map((item, idx) => (
                <div key={item.category} className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {item.category}
                    </span>
                    <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {formatRupiah(item.amount)} ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        activeTab === 'pemasukan' && idx === 0
                          ? 'bg-light-income dark:bg-dark-income'
                          : BAR_COLORS[idx % BAR_COLORS.length]
                      }`}
                      style={{ width: `${Math.max(item.percentage, 4)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>
      </section>

      {/* Daftar Transaksi */}
      <section aria-labelledby="transactions-heading" className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2
            id="transactions-heading"
            className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
          >
            Catatan &amp; Keterangan
          </h2>
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {filteredTransactions.length} transaksi
          </span>
        </div>

        {filteredTransactions.length === 0 ? (
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-center py-gutter-lg">
            Belum ada catatan pada bulan dan filter kantong ini.
          </p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {filteredTransactions.map((tx) => (
              <TransactionCard
                key={tx.id ?? tx.createdAt}
                transaction={tx}
                showDate
                onDelete={onDeleteTransaction}
              />
            ))}
          </ul>
        )}
      </section>

      {/* Floating Quick-Add Action */}
      <div className="fixed bottom-20 md:bottom-8 right-page-margin md:right-gutter-lg z-30">
        <button
          type="button"
          onClick={() => setQuickAddOpen(true)}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-lg hover:bg-sage-700 dark:hover:opacity-90 active:scale-95 transition-transform duration-state-change ease-state-change"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span>Catat Transaksi</span>
        </button>
      </div>

      <QuickAddModal
        open={quickAddOpen}
        onClose={() => setQuickAddOpen(false)}
        onSubmit={onAddTransaction}
      />
    </div>
  );
}
