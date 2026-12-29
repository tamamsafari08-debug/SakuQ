import { useState } from 'react';
import { getCategoryIcon } from '../data/mockData';
import type { Transaction } from '../types/finance';
import { formatDateId, formatSignedRupiah } from '../utils/format';

export interface TransactionCardProps {
  readonly transaction: Transaction;
  readonly showDate?: boolean;
  readonly onDelete?: (id: number) => void;
}

export function TransactionCard({
  transaction,
  showDate = false,
  onDelete,
}: TransactionCardProps) {
  const [showReceipt, setShowReceipt] = useState(false);
  const isIncome = transaction.type === 'pemasukan';
  const isCash = transaction.pocket === 'cash';
  const icon = getCategoryIcon(transaction.category, transaction.type);

  return (
    <li className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
      <div className="flex items-start justify-between gap-gutter-sm">
        <div className="flex items-start gap-gutter-sm min-w-0">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
              isIncome
                ? 'bg-light-income-container dark:bg-dark-income-container text-light-on-income-container dark:text-dark-on-income-container'
                : 'bg-light-expense-container dark:bg-dark-expense-container text-light-on-expense-container dark:text-dark-on-expense-container'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {icon}
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs min-w-0">
            <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
              {transaction.title}
            </p>
            {transaction.note && (
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Keterangan: {transaction.note}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-gutter-xs mt-gutter-xs">
              <span
                className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full ${
                  isCash
                    ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                    : 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                }`}
              >
                {isCash ? 'Kantong Tunai' : 'Kantong Non-Tunai'}
              </span>
              {showDate && (
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {formatDateId(transaction.date)}
                </span>
              )}
              {transaction.receiptDataUrl && (
                <button
                  type="button"
                  onClick={() => setShowReceipt((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary border border-light-outline-variant dark:border-dark-outline-variant"
                >
                  <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                    receipt
                  </span>
                  <span>{showReceipt ? 'Tutup Bukti' : 'Lihat Bukti'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-gutter-xs shrink-0">
          <span
            className={`font-label text-label-lg tabular-nums ${
              isIncome
                ? 'text-light-income dark:text-dark-income'
                : 'text-light-expense dark:text-dark-expense'
            }`}
          >
            {formatSignedRupiah(transaction.amount, transaction.type)}
          </span>
          {onDelete && transaction.id !== undefined && (
            <button
              type="button"
              onClick={() => onDelete(transaction.id!)}
              aria-label={`Hapus transaksi ${transaction.title}`}
              className="w-7 h-7 rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-expense-container dark:hover:bg-dark-expense-container hover:text-light-on-expense-container dark:hover:text-dark-on-expense-container flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                delete
              </span>
            </button>
          )}
        </div>
      </div>

      {showReceipt && transaction.receiptDataUrl && (
        <div className="pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
          <img
            src={transaction.receiptDataUrl}
            alt={transaction.receiptFilename || 'Foto bukti transaksi'}
            className="w-full max-h-64 object-contain rounded-md bg-light-surface-container-low dark:bg-dark-surface-container"
          />
        </div>
      )}
    </li>
  );
}
