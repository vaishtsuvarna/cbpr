
'use client';

import React, { useState, useEffect } from 'react';
import WalletCard from '@/components/WalletCard';
import HeaderBox from '@/components/HeaderBox';

// Mock data
const mockUser = {
  firstName: "John",
  lastName: "Doe",
};

const mockAccounts = [
  {
    id: "1",
    bankName: "Bank of America",
    accountNumber: "****1234",
    balance: 1200.50,
    currency: "USD"
  },
  {
    id: "2",
    bankName: "Chase",
    accountNumber: "****5678",
    balance: 500.75,
    currency: "USD"
  }
];

const MyWallets = () => {
  const [user, setUser] = useState(mockUser);
  const [accounts, setAccounts] = useState(mockAccounts);

  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <p>Loading wallets...</p>;

  return (
    <section className='flex'>
      <div className="my-banks">
        <HeaderBox 
          title="My Wallets"
          subtext="Effortlessly manage your cross-border accounts."
        />

        <div className="space-y-4">
          <h2 className="header-2">
            Your Wallets
          </h2>
          <div className="flex flex-wrap gap-6">
            {accounts.map((account) => (
              <WalletCard
                key={account.id}
                walletName={account.bankName}
                balance={`${account.balance} ${account.currency}`}
                walletId={account.accountNumber}
                userName={user?.firstName || ""}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MyWallets;

