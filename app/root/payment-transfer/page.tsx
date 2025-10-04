'use client';

import React, { useState, useEffect } from 'react';
import HeaderBox from '@/components/HeaderBox';
import PaymentTransferForm from '@/components/PaymentTransferForm';

// Mock accounts to simulate user accounts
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

const Transfer = () => {
  const [accounts, setAccounts] = useState(mockAccounts);
  const [isLoading, setIsLoading] = useState(true);

  // Optional: simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <p>Loading accounts...</p>;
  }

  return (
    <section className="payment-transfer">
      <HeaderBox 
        title="Payment Transfer"
        subtext="Please provide any specific details or notes related to the payment transfer"
      />

      <section className="size-full pt-5">
        <PaymentTransferForm accounts={accounts} />
      </section>
    </section>
  );
}

export default Transfer;
