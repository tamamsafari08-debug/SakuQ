import { useRef, useState } from 'react';
import {
  clearAllTransactions,
  exportBackupJson,
  exportTransactionsCsv,
  importBackupJson,
} from '../db/database';
import { getTodayIsoDate } from '../utils/format';
import { AppIcon } from './AppIcon';

export interface BackupModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

async function saveOrShareFile(
  content: string,
  filename: string,
  mimeType: string
): Promise<'shared' | 'downloaded' | 'copied'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([content], filename, { type: mimeType });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: filename,
          files: [file],
        });
        return 'shared';
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        throw err;
      }
    }
  }

  try {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return 'downloaded';
  } catch {
    await navigator.clipboard.writeText(content);
    return 'copied';
  }
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleExportJson = async () => {
    try {
      const json = await exportBackupJson();
      const mode = await saveOrShareFile(
        json,
        `sakuq-backup-${getTodayIsoDate()}.json`,
        'application/json'
      );
      setIsError(false);
      setStatusMessage(
        mode === 'shared'
          ? 'Backup JSON siap disimpan/dibagikan.'
          : mode === 'copied'
            ? 'Backup JSON disalin ke clipboard.'
            : 'Backup JSON berhasil diunduh.'
      );
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setIsError(true);
      setStatusMessage('Gagal mengekspor backup JSON.');
    }
  };

  const handleExportCsv = async () => {
    try {
      const csv = await exportTransactionsCsv();
      const mode = await saveOrShareFile(
        csv,
        `sakuq-transaksi-${getTodayIsoDate()}.csv`,
        'text/csv;charset=utf-8'
      );
      setIsError(false);
      setStatusMessage(
        mode === 'shared'
          ? 'File CSV siap disimpan/dibagikan.'
          : mode === 'copied'
            ? 'Data CSV disalin ke clipboard.'
            : 'File CSV berhasil diunduh.'
      );
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setIsError(true);
      setStatusMessage('Gagal mengekspor file CSV.');
    }
  };

  const handleCopyBackup = async () => {
    try {
      const json = await exportBackupJson();
      await navigator.clipboard.writeText(json);
      setIsError(false);
      setStatusMessage('Data backup JSON disalin ke clipboard.');
    } catch {
      setIsError(true);
      setStatusMessage('Gagal menyalin backup ke clipboard.');
    }
  };

  const handleResetAll = async () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    try {
      await clearAllTransactions();
      setConfirmReset(false);
      setIsError(false);
      setStatusMessage('Semua transaksi berhasil dihapus. Saldo kembali Rp 0.');
    } catch {
      setIsError(true);
      setStatusMessage('Gagal menghapus semua transaksi.');
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const count = await importBackupJson(text);
      setIsError(false);
      setStatusMessage(`Berhasil memulihkan ${count} transaksi dari backup.`);
    } catch (err) {
      setIsError(true);
      setStatusMessage(
        err instanceof Error ? err.message : 'File backup tidak valid.'
      );
    } finally {
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/40 dark:bg-dark-surface-container-lowest/70 flex items-end md:items-center justify-center p-page-margin"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="backup-modal-title"
        className="w-full max-w-md rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <div>
            <h2
              id="backup-modal-title"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              Backup &amp; Restore Offline
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Data tersimpan di IndexedDB perangkat Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog backup"
            className="w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-surface-container dark:hover:bg-dark-surface-container-highest"
          >
            <AppIcon name="close" className="w-4 h-4" />
          </button>
        </div>

        {statusMessage && (
          <div
            role="status"
            className={`rounded-lg px-gutter-md py-gutter-sm border font-label text-label-md ${
              isError
                ? 'bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border-light-error dark:border-dark-error'
                : 'bg-light-income-container dark:bg-dark-income-container text-light-on-income-container dark:text-dark-on-income-container border-light-income dark:border-dark-income'
            }`}
          >
            {statusMessage}
          </div>
        )}

        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={handleExportJson}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-95 transition-opacity"
          >
            <AppIcon name="download" className="w-4 h-4" />
            <span>Ekspor Backup (JSON)</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-95 transition-opacity"
          >
            <AppIcon name="table_view" className="w-4 h-4" />
            <span>Ekspor Excel / CSV</span>
          </button>

          <button
            type="button"
            onClick={handleCopyBackup}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container-highest transition-colors"
          >
            <AppIcon name="copy" className="w-4 h-4" />
            <span>Salin Backup JSON</span>
          </button>

          <label className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-lg cursor-pointer hover:bg-light-surface-container dark:hover:bg-dark-surface-container-highest transition-colors">
            <AppIcon name="upload" className="w-4 h-4" />
            <span>Pulihkan dari Backup (JSON)</span>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </label>

          <div className="pt-gutter-sm mt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
            <button
              type="button"
              onClick={handleResetAll}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-expense-container dark:bg-dark-expense-container text-light-on-expense-container dark:text-dark-on-expense-container font-label text-label-lg hover:opacity-95 transition-opacity"
            >
              <AppIcon name="delete" className="w-4 h-4" />
              <span>
                {confirmReset
                  ? 'Ketuk Sekali Lagi untuk Hapus Semua'
                  : 'Hapus Semua Transaksi (Mulai dari 0)'}
              </span>
            </button>
            {confirmReset && (
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="w-full py-2 font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:underline"
              >
                Batal
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
