import { Link } from 'react-router-dom';
import { PocketDonutChart } from '../components/PocketDonutChart';
import { TransactionCard } from '../components/TransactionCard';
import { APP_INFO } from '../data/mockData';
import type { PocketBalance, Transaction } from '../types/finance';
import { formatRupiah } from '../utils/format';

export interface DashboardPageProps {
  readonly balances: PocketBalance;
  readonly totals: {
    readonly income: number;
    readonly expense: number;
    readonly cashExpense: number;
    readonly nonTunaiExpense: number;
  };
  readonly recentTransactions: readonly Transaction[];
}

export function DashboardPage({
  balances,
  totals,
  recentTransactions,
}: DashboardPageProps) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Top Grid: Hero Balance + Quick Action & Pockets */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
        {/* Hero Total Balance Card */}
        <section aria-label="Total saldo pribadi" className="md:col-span-7">
          <article className="w-full rounded-xl bg-light-primary dark:bg-dark-primary-container text-light-on-primary dark:text-dark-on-primary-container p-gutter-lg flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-lg text-light-on-primary dark:text-dark-on-primary-container">
                Total Saldo Saat Ini
              </span>
              <span className="font-label text-label-sm bg-sage-700 dark:bg-dark-primary/20 text-light-on-primary dark:text-dark-on-primary-container px-gutter-sm py-gutter-xs rounded-full">
                {APP_INFO.pocketsLabel}
              </span>
            </header>

            <div>
              <p className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary dark:text-dark-on-primary-container tabular-nums">
                {formatRupiah(balances.total)}
              </p>
              <p className="font-body text-body-sm text-sage-100 dark:text-dark-on-primary-container/80 mt-gutter-xs">
                {APP_INFO.pocketsDescription}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-sage-500 dark:border-dark-primary/30">
              <div className="flex items-center gap-gutter-sm">
                <div className="w-8 h-8 rounded-full bg-sage-700 dark:bg-dark-primary/20 text-sage-100 dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    south_west
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-sage-100 dark:text-dark-on-primary-container/80">
                    Pemasukan
                  </p>
                  <p className="font-title text-title-md text-light-on-primary dark:text-dark-on-primary-container tabular-nums truncate">
                    {formatRupiah(totals.income)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-gutter-sm">
                <div className="w-8 h-8 rounded-full bg-sage-700 dark:bg-dark-primary/20 text-sage-100 dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                    north_east
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-sage-100 dark:text-dark-on-primary-container/80">
                    Pengeluaran
                  </p>
                  <p className="font-title text-title-md text-light-on-primary dark:text-dark-on-primary-container tabular-nums truncate">
                    {formatRupiah(totals.expense)}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </section>

        {/* Right Column on Tablet: Quick Action + Kantong */}
        <div className="md:col-span-5 flex flex-col gap-gutter-lg">
          {/* Quick Action */}
          <section aria-label="Aksi cepat">
            <Link
              to="/catat"
              className="w-full rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-sage-200 dark:hover:opacity-90 transition-colors duration-state-change ease-state-change"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <div className="w-10 h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    add
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-label text-label-lg text-light-on-primary-container dark:text-dark-on-primary-container">
                    Catat Baru
                  </p>
                  <p className="font-body text-body-sm text-light-on-primary-container/85 dark:text-dark-on-primary-container/85">
                    Tambah pemasukan atau pengeluaran
                  </p>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-title-md text-light-on-primary-container dark:text-dark-on-primary-container shrink-0"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </Link>
          </section>

          {/* Kantong Tunai & Non-Tunai */}
          <section aria-labelledby="dash-pockets-heading" className="flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2
                id="dash-pockets-heading"
                className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
              >
                Kantong Keuangan
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Tunai &amp; Non-Tunai
              </span>
            </div>

            <div className="grid grid-cols-2 items-stretch gap-gutter-sm">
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
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Uang tunai
                  </p>
                  <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {formatRupiah(balances.cash)}
                  </p>
                </div>
              </article>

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
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Bank &amp; E-Wallet
                  </p>
                  <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {formatRupiah(balances.nonTunai)}
                  </p>
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Grid: Donut Chart + Recent Transactions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
        <section aria-label="Grafik pengeluaran per kantong" className="md:col-span-5">
          <PocketDonutChart
            title="Grafik Tunai & Non-Tunai"
            subtitle="Proporsi pengeluaran tercatat"
            centerLabel="Keluar"
            cashExpense={totals.cashExpense}
            nonTunaiExpense={totals.nonTunaiExpense}
          />
        </section>

        <section
          aria-labelledby="recent-tx-heading"
          className="md:col-span-7 flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2
              id="recent-tx-heading"
              className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface"
            >
              Aktivitas Terbaru
            </h2>
            <Link
              to="/riwayat"
              className="font-label text-label-md text-light-primary dark:text-dark-primary hover:underline"
            >
              Lihat Semua
            </Link>
          </div>

          {recentTransactions.length === 0 ? (
            <div className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg text-center">
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Belum ada transaksi. Mulai catat transaksi pertama Anda.
              </p>
            </div>
          ) : (
            <ul className="flex flex-col gap-gutter-sm">
              {recentTransactions.slice(0, 5).map((tx) => (
                <TransactionCard key={tx.id ?? tx.createdAt} transaction={tx} showDate />
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
