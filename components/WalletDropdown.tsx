import React, { useState } from "react";

// Simple wallet type
type Wallet = {
  id: string;
  name: string;
  balance: number;
};

type WalletDropdownProps = {
  wallets: Wallet[];
  setValue?: (field: string, value: string) => void;
  otherStyles?: string;
};

const WalletDropdown: React.FC<WalletDropdownProps> = ({
  wallets = [],
  setValue,
  otherStyles,
}) => {
  const [selected, setSelected] = useState<Wallet>(wallets[0]);

  const handleWalletChange = (id: string) => {
    const wallet = wallets.find((w) => w.id === id)!;
    setSelected(wallet);

    if (setValue) {
      setValue("selectedWallet", id);
    }
  };

  return (
    <div className={`relative w-full md:w-[300px] ${otherStyles}`}>
      <select
        className="w-full bg-white border rounded-md p-2"
        value={selected?.id}
        onChange={(e) => handleWalletChange(e.target.value)}
      >
        {wallets.map((wallet) => (
          <option key={wallet.id} value={wallet.id}>
            {wallet.name} - ${wallet.balance.toLocaleString()}
          </option>
        ))}
      </select>
    </div>
  );
};

export default WalletDropdown;
