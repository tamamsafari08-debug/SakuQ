import { useCallback, useEffect, useMemo } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, ensureDatabaseSeeded } from '../db/database';
import type {
  CategoryBreakdownItem,
  PocketBalance,
  PocketType,
  Transaction,
  TransactionType,
} from '../types/finance';
import { getMonthKey } from '../utils/format';

export interface NewTransactionInput {
  type: TransactionType;
  pocket: PocketType;
  title: string;
  amount: number;
  date: string;
  category: string;
  note: string;
  receiptDataUrl?: string;
  receiptFilename?: string;
}

export function useTransactions() {
  useEffect(() => {
    void ensureDatabaseSeeded();
  }, []);

  const transactions = useLiveQuery(async () => {
    await ensureDatabaseSeeded();
    const list = await db.transactions.toArray();
    return list.sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return b.createdAt - a.createdAt;
    });
  }, []);

  const isLoading = transactions === undefined;
  const items = transactions ?? [];

  const addTransaction = useCallback(async (input: NewTransactionInput) => {
    const record: Omit<Transaction, 'id'> = {
      ...input,
      title: input.title.trim() || input.category,
      note: input.note.trim(),
      amount: Math.round(input.amount),
      createdAt: Date.now(),
    };
    return db.transactions.add(record);
  }, []);

  const deleteTransaction = useCallback(async (id: number) => {
    await db.transactions.delete(id);
  }, []);

  const balances = useMemo<PocketBalance>(() => {
    let cash = 0;
    let nonTunai = 0;
    for (const tx of items) {
      const delta = tx.type === 'pemasukan' ? tx.amount : -tx.amount;
      if (tx.pocket === 'cash') cash += delta;
      else nonTunai += delta;
    }
    return { cash, nonTunai, total: cash + nonTunai };
  }, [items]);

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;
    let cashExpense = 0;
    let nonTunaiExpense = 0;
    for (const tx of items) {
      if (tx.type === 'pemasukan') {
        income += tx.amount;
      } else {
        expense += tx.amount;
        if (tx.pocket === 'cash') cashExpense += tx.amount;
        else nonTunaiExpense += tx.amount;
      }
    }
    return { income, expense, cashExpense, nonTunaiExpense };
  }, [items]);

  return {
    transactions: items,
    isLoading,
    balances,
    totals,
    addTransaction,
    deleteTransaction,
  };
}

export function computeMonthlySummary(
  transactions: readonly Transaction[],
  year: number,
  monthIndex: number
) {
  const prefix = getMonthKey(year, monthIndex);
  const monthly = transactions.filter((tx) => tx.date.startsWith(prefix));

  let cashIn = 0;
  let cashOut = 0;
  let nonTunaiIn = 0;
  let nonTunaiOut = 0;

  for (const tx of monthly) {
    if (tx.pocket === 'cash') {
      if (tx.type === 'pemasukan') cashIn += tx.amount;
      else cashOut += tx.amount;
    } else {
      if (tx.type === 'pemasukan') nonTunaiIn += tx.amount;
      else nonTunaiOut += tx.amount;
    }
  }

  const totalExpense = cashOut + nonTunaiOut;
  const totalIncome = cashIn + nonTunaiIn;

  const buildBreakdown = (
    type: TransactionType,
    pocketFilter: 'all' | PocketType
  ): CategoryBreakdownItem[] => {
    const filtered = monthly.filter(
      (tx) => tx.type === type && (pocketFilter === 'all' || tx.pocket === pocketFilter)
    );
    const total = filtered.reduce((acc, tx) => acc + tx.amount, 0);
    const map = new Map<string, number>();
    for (const tx of filtered) {
      map.set(tx.category, (map.get(tx.category) ?? 0) + tx.amount);
    }
    return Array.from(map.entries())
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
      }))
      .sort((a, b) => b.amount - a.amount);
  };

  return {
    monthly,
    cashIn,
    cashOut,
    nonTunaiIn,
    nonTunaiOut,
    totalExpense,
    totalIncome,
    buildBreakdown,
  };
}
