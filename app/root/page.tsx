'use client';

import React, { useState, useEffect } from 'react';
import HeaderBox from '@/components/HeaderBox';
import RecentTransactions from '@/components/RecentTransaction';
import RightSidebar from '@/components/RightSidebar';
import TotalBalanceBox from '@/components/TotalBalanceBox';

// Add mockWallets to match Wallet[] type expected by TotalBalanceBox and RecentTransactions
const mockWallets = [
  {
    $id: "w1",
    publicKey: "publicKey1",
    privateKeyHash: "privateKeyHash1",
    network: "mainnet",
    walletType: "hardware",
    shareableId: "shareable1",
    userId: "user1",
    balance: 1200.50,
    currency: "USD",
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z"
  },
  {
    $id: "w2",
    publicKey: "publicKey2",
    privateKeyHash: "privateKeyHash2",
    network: "testnet",
    walletType: "software",
    shareableId: "shareable2",
    userId: "user1",
    balance: 500.75,
    currency: "USD",
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z"
  }
];
import AuthForm from '@/components/AuthForm';

// Mock user, accounts, and transactions
const mockUser = {
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com"
};

const mockAccounts = [
  {
    $id: "1",
    walletId: "wallet1",
    userId: "user1",
    bankName: "Bank of America",
    accountNumber: "****1234",
    balance: 1200.50,
    balanceUSD: 1200.50,
    currency: "USD",
    appwriteItemId: "acc1",
    type: "checking",
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z"
  },
  {
    $id: "2",
    walletId: "wallet2",
    userId: "user1",
    bankName: "Chase",
    balanceUSD: 500.75,
    currency: "USD",
    appwriteItemId: "acc2",
    type: "savings",
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z"
  }
];

const mockTransactions = [
  { id: 1, date: "2025-10-01", description: "Payment", amount: -100 },
  { id: 2, date: "2025-10-02", description: "Salary", amount: 2000 },
  { id: 3, date: "2025-10-03", description: "Transfer", amount: -50 },
  // add more mock transactions as needed
];

interface SearchParamProps {
  searchParams?: {
    id?: string;
    page?: string;
  }
}

const Home = ({ searchParams }: SearchParamProps) => {
  const [accounts, setAccounts] = useState(mockAccounts);
  const [wallets, setWallets] = useState(mockWallets);
  const [transactions, setTransactions] = useState(mockTransactions);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  // Mock user for demonstration
  const user = mockUser;

  // Optional: simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <p>Loading home page...</p>;
  }
  const appwriteItemId = searchParams?.id || accounts[0].appwriteItemId;

  return (
    <section className="home">
      <div className="home-content">
        <header className="home-header">
          <HeaderBox 
            type="greeting"
            title="Welcome"
            user={user.firstName || 'Guest'}
            subtext="Access and manage your account and transactions efficiently."
          />

          <TotalBalanceBox 
            totalBanks={wallets.length}
            totalCurrentBalance={wallets.reduce((sum, w) => sum + (w.balance ?? 0), 0)}
          />
        </header>

        <RecentTransactions 
          wallets={wallets}
          transactions={transactions}
          appwriteItemId={appwriteItemId}
          page={currentPage}
        />
      </div>

      <RightSidebar 
        mockUser={user}
        transactions={transactions}
        banks={wallets.slice(0, 2)}
      />
    </section>
  );
}

export default Home;
