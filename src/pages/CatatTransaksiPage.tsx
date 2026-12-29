import { useRef, useState } from 'react';
import { CATEGORIES, QUICK_AMOUNTS } from '../data/mockData';
import type { NewTransactionInput } from '../hooks/useTransactions';
import type { PocketBalance, PocketType, TransactionType } from '../types/finance';
import { formatDots, formatRupiah, getTodayIsoDate } from '../utils/format';

export interface CatatTransaksiPageProps {
  readonly balances: PocketBalance;
  readonly onAddTransaction: (input: NewTransactionInput) => Promise<unknown>;
}

export function CatatTransaksiPage({
  balances,
  onAddTransaction,
}: CatatTransaksiPageProps) {
  const [type, setType] = useState<TransactionType>('pengeluaran');
  const [pocket, setPocket] = useState<PocketType>('cash');
  const [title, setTitle] = useState('');
  const [amountText, setAmountText] = useState('');
  const [date, setDate] = useState(getTodayIsoDate());
  const [category, setCategory] = useState<string>(CATEGORIES[0].label);
  const [note, setNote] = useState('');
  const [receiptDataUrl, setReceiptDataUrl] = useState<string | undefined>();
  const [receiptFilename, setReceiptFilename] = useState<string | undefined>();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleQuickAmount = (add: number) => {
    const current = Number(amountText.replace(/\D/g, '') || '0');
    setAmountText(formatDots(current + add));
  };

  const handleReceiptChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setReceiptDataUrl(undefined);
      setReceiptFilename(undefined);
      return;
    }
    setReceiptFilename(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setReceiptDataUrl(ev.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearReceipt = () => {
    setReceiptDataUrl(undefined);
    setReceiptFilename(undefined);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = amountText.replace(/\D/g, '');
    const amount = Number(digits);
    if (!amount) return;

    await onAddTransaction({
      type,
      pocket,
      title: title.trim() || category,
      amount,
      date: date || getTodayIsoDate(),
      category,
      note: note.trim(),
      receiptDataUrl,
      receiptFilename,
    });

    setToastMessage(
      `Transaksi Rp ${formatDots(amount)} (${date})${
        receiptDataUrl ? ' dengan bukti' : ''
      } berhasil disimpan offline!`
    );
    setTitle('');
    setAmountText('');
    setNote('');
    clearReceipt();
  };

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-gutter-lg">
      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="rounded-lg bg-light-income-container dark:bg-dark-income-container text-light-on-income-container dark:text-dark-on-income-container border border-light-income dark:border-dark-income px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm"
        >
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              check_circle
            </span>
            <span className="font-label text-label-md">{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Tutup notifikasi"
            className="text-light-on-income-container dark:text-dark-on-income-container"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
        {/* Jenis Transaksi */}
        <section aria-label="Jenis transaksi" className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            Jenis Arus Kas
          </span>
          <div className="grid grid-cols-2 p-gutter-xs rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high gap-gutter-xs">
            <button
              type="button"
              onClick={() => setType('pengeluaran')}
              aria-pressed={type === 'pengeluaran'}
              className={`flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                type === 'pengeluaran'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-expense dark:text-dark-expense'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                north_east
              </span>
              <span>Pengeluaran</span>
            </button>

            <button
              type="button"
              onClick={() => setType('pemasukan')}
              aria-pressed={type === 'pemasukan'}
              className={`flex items-center justify-center gap-gutter-xs py-gutter-sm px-gutter-md rounded-full font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                type === 'pemasukan'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-income dark:text-dark-income'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                south_west
              </span>
              <span>Pemasukan</span>
            </button>
          </div>
        </section>

        {/* Pilih Kantong */}
        <section aria-label="Pilih kantong" className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            Pilih Kantong
          </span>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() => setPocket('cash')}
              aria-pressed={pocket === 'cash'}
              className={`h-full text-left rounded-lg border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-state-change ease-state-change ${
                pocket === 'cash'
                  ? 'bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <div className="flex items-center gap-gutter-xs text-light-primary dark:text-dark-primary">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  payments
                </span>
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Tunai
                </span>
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Saldo: {formatRupiah(balances.cash)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPocket('non-tunai')}
              aria-pressed={pocket === 'non-tunai'}
              className={`h-full text-left rounded-lg border p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-state-change ease-state-change ${
                pocket === 'non-tunai'
                  ? 'bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary'
                  : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <div className="flex items-center gap-gutter-xs text-light-primary dark:text-dark-primary">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  account_balance_wallet
                </span>
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  Non-Tunai
                </span>
              </div>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Saldo: {formatRupiah(balances.nonTunai)}
              </span>
            </button>
          </div>
        </section>

        {/* Nominal dengan Titik */}
        <section aria-label="Nominal transaksi" className="flex flex-col gap-gutter-sm">
          <label
            htmlFor="amount-input"
            className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
          >
            Nominal (Rp)
          </label>
          <div className="relative flex items-center rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-md py-gutter-sm focus-within:border-light-primary dark:focus-within:border-dark-primary">
            <span className="font-headline text-headline-md text-light-on-surface-variant dark:text-dark-on-surface-variant mr-gutter-sm">
              Rp
            </span>
            <input
              id="amount-input"
              type="text"
              inputMode="numeric"
              required
              value={amountText}
              onChange={(e) => setAmountText(formatDots(e.target.value))}
              placeholder="25.000"
              className="w-full border-0 bg-transparent p-0 font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface tabular-nums focus:ring-0"
            />
          </div>
          <div className="flex flex-wrap items-center gap-gutter-xs">
            {QUICK_AMOUNTS.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => handleQuickAmount(amt)}
                className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-highest tabular-nums transition-colors"
              >
                +{formatDots(amt)}
              </button>
            ))}
          </div>
        </section>

        {/* Judul & Tanggal (2 columns on Tablet) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <section aria-label="Judul transaksi" className="flex flex-col gap-gutter-sm">
            <label
              htmlFor="title-input"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Judul Transaksi
            </label>
            <div className="relative flex items-center rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-md py-gutter-sm focus-within:border-light-primary dark:focus-within:border-dark-primary">
              <input
                id="title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Makan Siang Warteg"
                className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:ring-0"
              />
            </div>
          </section>

          <section aria-label="Tanggal transaksi" className="flex flex-col gap-gutter-sm">
            <label
              htmlFor="date-input"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Tanggal Transaksi
            </label>
            <div className="relative flex items-center rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-md py-gutter-sm focus-within:border-light-primary dark:focus-within:border-dark-primary">
              <input
                id="date-input"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums focus:ring-0"
              />
            </div>
          </section>
        </div>

        {/* Kategori */}
        <section aria-label="Kategori" className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            Kategori
          </span>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {CATEGORIES.map((cat) => {
              const active = category === cat.label;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.label)}
                  className={`px-gutter-md py-gutter-sm rounded-full font-label text-label-md transition-colors duration-state-change ease-state-change ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Keterangan */}
        <section aria-label="Keterangan transaksi" className="flex flex-col gap-gutter-sm">
          <label
            htmlFor="note-input"
            className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
          >
            Keterangan
          </label>
          <textarea
            id="note-input"
            rows={3}
            required
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Contoh: Nasi ayam + es teh bareng teman kantor"
            className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-light-primary dark:focus:border-dark-primary focus:ring-light-primary dark:focus:ring-dark-primary"
          />
        </section>

        {/* Foto Bukti Transaksi (Opsional) */}
        <section aria-label="Foto bukti transaksi" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label
              htmlFor="receipt-input"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Foto Bukti Transaksi
            </label>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Opsional
            </span>
          </div>

          {!receiptDataUrl ? (
            <label
              htmlFor="receipt-input"
              className="rounded-lg border border-dashed border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high p-gutter-md flex items-center gap-gutter-sm cursor-pointer transition-colors duration-state-change ease-state-change"
            >
              <div className="w-10 h-10 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add_a_photo
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Unggah foto struk atau bukti
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  JPG atau PNG, tersimpan offline di perangkat
                </span>
              </div>
              <input
                ref={fileInputRef}
                id="receipt-input"
                type="file"
                accept="image/*"
                onChange={handleReceiptChange}
                className="sr-only"
              />
            </label>
          ) : (
            <div className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-sm flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <img
                  src={receiptDataUrl}
                  alt="Pratinjau bukti transaksi"
                  className="w-12 h-12 rounded-md object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface truncate">
                    {receiptFilename || 'bukti-transaksi.jpg'}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Bukti terlampir
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={clearReceipt}
                aria-label="Hapus foto bukti"
                className="w-8 h-8 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-expense-container dark:hover:bg-dark-expense-container hover:text-light-on-expense-container dark:hover:text-dark-on-expense-container flex items-center justify-center shrink-0 transition-colors"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          )}
        </section>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-sage-700 dark:hover:opacity-90 active:scale-95 transition-transform duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            check
          </span>
          <span>Simpan Transaksi</span>
        </button>
      </form>
    </div>
  );
}
