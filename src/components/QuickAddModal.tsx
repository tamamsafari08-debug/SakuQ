import { useState } from 'react';
import type { NewTransactionInput } from '../hooks/useTransactions';
import type { PocketType, TransactionType } from '../types/finance';
import { formatDots, getTodayIsoDate } from '../utils/format';

export interface QuickAddModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onSubmit: (input: NewTransactionInput) => Promise<unknown>;
}

export function QuickAddModal({ open, onClose, onSubmit }: QuickAddModalProps) {
  const [type, setType] = useState<TransactionType>('pengeluaran');
  const [pocket, setPocket] = useState<PocketType>('cash');
  const [title, setTitle] = useState('');
  const [amountText, setAmountText] = useState('');
  const [note, setNote] = useState('');

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = amountText.replace(/\D/g, '');
    const amount = Number(digits);
    if (!title.trim() || !amount) return;

    await onSubmit({
      type,
      pocket,
      title: title.trim(),
      amount,
      date: getTodayIsoDate(),
      category: type === 'pemasukan' ? 'Gaji & Bonus' : 'Makan & Minum',
      note: note.trim(),
    });

    setTitle('');
    setAmountText('');
    setNote('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-40 bg-light-on-surface/40 dark:bg-dark-surface-container-lowest/70 flex items-end md:items-center justify-center p-page-margin"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-add-modal-title"
        className="w-full max-w-md rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2
            id="quick-add-modal-title"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Catat Transaksi Cepat
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form"
            className="w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface flex items-center justify-center hover:bg-light-surface-container dark:hover:bg-dark-surface-container-highest"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="grid grid-cols-2 gap-gutter-sm">
            <label className="flex items-center justify-center gap-gutter-xs p-gutter-sm rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container cursor-pointer">
              <input
                type="radio"
                name="quickTxType"
                value="pengeluaran"
                checked={type === 'pengeluaran'}
                onChange={() => setType('pengeluaran')}
                className="text-light-primary dark:text-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary"
              />
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Pengeluaran
              </span>
            </label>
            <label className="flex items-center justify-center gap-gutter-xs p-gutter-sm rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container cursor-pointer">
              <input
                type="radio"
                name="quickTxType"
                value="pemasukan"
                checked={type === 'pemasukan'}
                onChange={() => setType('pemasukan')}
                className="text-light-primary dark:text-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary"
              />
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Pemasukan
              </span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <label className="flex items-center justify-center gap-gutter-xs p-gutter-sm rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container cursor-pointer">
              <input
                type="radio"
                name="quickTxPocket"
                value="cash"
                checked={pocket === 'cash'}
                onChange={() => setPocket('cash')}
                className="text-light-primary dark:text-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary"
              />
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Kantong Tunai
              </span>
            </label>
            <label className="flex items-center justify-center gap-gutter-xs p-gutter-sm rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container cursor-pointer">
              <input
                type="radio"
                name="quickTxPocket"
                value="non-tunai"
                checked={pocket === 'non-tunai'}
                onChange={() => setPocket('non-tunai')}
                className="text-light-primary dark:text-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary"
              />
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Kantong Non-Tunai
              </span>
            </label>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="quick-tx-title"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Judul Transaksi
            </label>
            <input
              id="quick-tx-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Misal: Beli Kopi Susu"
              className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="quick-tx-amount"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Nominal (Rp)
            </label>
            <input
              id="quick-tx-amount"
              type="text"
              inputMode="numeric"
              required
              value={amountText}
              onChange={(e) => setAmountText(formatDots(e.target.value))}
              placeholder="25.000"
              className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="quick-tx-note"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Keterangan
            </label>
            <input
              id="quick-tx-note"
              type="text"
              required
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Catatan singkat transaksi"
              className="w-full rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-sage-700 dark:hover:opacity-90 transition-colors"
          >
            <span>Simpan Catatan</span>
          </button>
        </form>
      </div>
    </div>
  );
}
