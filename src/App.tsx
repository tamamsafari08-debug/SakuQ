import { useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { BackupModal } from './components/BackupModal';
import { useTheme } from './hooks/useTheme';
import { useTransactions } from './hooks/useTransactions';
import { CatatTransaksiPage } from './pages/CatatTransaksiPage';
import { DashboardPage } from './pages/DashboardPage';
import { LaporanBulananPage } from './pages/LaporanBulananPage';
import { RiwayatTransaksiPage } from './pages/RiwayatTransaksiPage';
import { formatDateId, formatMonthYearId, getTodayIsoDate } from './utils/format';

export interface AppContentProps {
  readonly initialDate?: string;
}

function AppContent({ initialDate = getTodayIsoDate() }: AppContentProps) {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { transactions, balances, totals, addTransaction, deleteTransaction } =
    useTransactions();

  const [backupOpen, setBackupOpen] = useState(false);

  const now = new Date();
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth());

  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear((y) => y - 1);
    } else {
      setSelectedMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear((y) => y + 1);
    } else {
      setSelectedMonth((m) => m + 1);
    }
  };

  const pageMeta = (() => {
    switch (location.pathname) {
      case '/catat':
        return {
          title: 'Catat Transaksi',
          headerRight: (
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant rounded-full px-gutter-md py-gutter-xs tabular-nums">
              {formatDateId(initialDate)}
            </span>
          ),
        };
      case '/riwayat':
        return {
          title: 'Riwayat Transaksi',
          headerRight: (
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant rounded-full px-gutter-md py-gutter-xs tabular-nums">
              {formatMonthYearId(selectedYear, selectedMonth)}
            </span>
          ),
        };
      case '/laporan':
        return {
          title: 'Laporan Bulanan',
          headerRight: (
            <div className="flex items-center gap-gutter-xs bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant rounded-full p-gutter-xs">
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="Bulan sebelumnya"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-highest transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface px-gutter-xs tabular-nums">
                {formatMonthYearId(selectedYear, selectedMonth)}
              </span>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Bulan berikutnya"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-highest transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          ),
        };
      default:
        return {
          title: 'Dashboard',
          headerRight: (
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant rounded-full px-gutter-md py-gutter-xs tabular-nums">
              {formatDateId(initialDate)}
            </span>
          ),
        };
    }
  })();

  return (
    <>
      <AppShell
        title={pageMeta.title}
        headerRight={pageMeta.headerRight}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenBackup={() => setBackupOpen(true)}
      >
        <Routes>
          <Route
            path="/"
            element={
              <DashboardPage
                balances={balances}
                totals={totals}
                recentTransactions={transactions}
              />
            }
          />
          <Route
            path="/catat"
            element={
              <CatatTransaksiPage
                balances={balances}
                onAddTransaction={addTransaction}
              />
            }
          />
          <Route
            path="/riwayat"
            element={
              <RiwayatTransaksiPage
                transactions={transactions}
                onDeleteTransaction={deleteTransaction}
              />
            }
          />
          <Route
            path="/laporan"
            element={
              <LaporanBulananPage
                transactions={transactions}
                balances={balances}
                selectedYear={selectedYear}
                selectedMonth={selectedMonth}
                onAddTransaction={addTransaction}
                onDeleteTransaction={deleteTransaction}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>

      <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />
    </>
  );
}

export interface AppProps {
  readonly initialDate?: string;
}

export default function App({ initialDate }: AppProps) {
  return (
    <HashRouter>
      <AppContent initialDate={initialDate} />
    </HashRouter>
  );
}
