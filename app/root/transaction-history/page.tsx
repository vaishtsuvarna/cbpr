'use client';

import React, { useState, useEffect } from 'react';
import HeaderBox from '@/components/HeaderBox';
import { Pagination } from '@/components/Pagination';
import TransactionsTable from '@/components/TransactionTable';
import { formatAmount } from '@/lib/utils';

interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: number;
}

interface Account {
  data: {
    name: string;
    officialName: string;
    mask: string;
    currentBalance: number;
  };
  transactions: Transaction[];
}

// Mock data
const mockAccount: Account = {
  data: {
    name: "Bank of America",
    officialName: "Bank of America Checking",
    mask: "1234",
    currentBalance: 2500.75,
  },
  transactions: [
    { id: 1, date: "2025-10-01", description: "Payment", amount: -100 },
    { id: 2, date: "2025-10-02", description: "Salary", amount: 2000 },
    { id: 3, date: "2025-10-03", description: "Transfer", amount: -50 },
  ],
};

interface SearchParamProps {
  searchParams?: {
    id?: string;
    page?: string;
  }
}

const TransactionHistory = ({ searchParams: { page } = {} }: SearchParamProps) => {
  const currentPage = Number(page) || 1;
  const [account, setAccount] = useState<Account>(mockAccount);

  const rowsPerPage = 10;
  const totalPages = Math.ceil(account.transactions.length / rowsPerPage);

  const indexOfLastTransaction = currentPage * rowsPerPage;
  const indexOfFirstTransaction = indexOfLastTransaction - rowsPerPage;

  const currentTransactions = account.transactions.slice(
    indexOfFirstTransaction, indexOfLastTransaction
  );

  return (
    <div className="transactions">
      <div className="transactions-header">
        <HeaderBox 
          title="Transaction History"
          subtext="See your wallet details and transactions."
        />
      </div>

      <div className="space-y-6">
        <div className="transactions-account">
          <div className="flex flex-col gap-2">
            <h2 className="text-18 font-bold text-white">{account.data.name}</h2>
            <p className="text-14 text-blue-25">{account.data.officialName}</p>
            <p className="text-14 font-semibold tracking-[1.1px] text-white">
              ●●●● ●●●● ●●●● {account.data.mask}
            </p>
          </div>
          
          <div className='transactions-account-balance'>
            <p className="text-14">Current balance</p>
            <p className="text-24 text-center font-bold">{formatAmount(account.data.currentBalance)}</p>
          </div>
        </div>

        <section className="flex w-full flex-col gap-6">
          <TransactionsTable transactions={currentTransactions} />
          {totalPages > 1 && (
            <div className="my-4 w-full">
              <Pagination totalPages={totalPages} page={currentPage} />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default TransactionHistory;

