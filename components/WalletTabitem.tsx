import React from "react";

type Wallet = {
  id: string;
  name: string;
};

type WalletTabItemProps = {
  wallet: Wallet;
  activeWalletId?: string;
  onSelect?: (id: string) => void;
};

export const WalletTabItem: React.FC<WalletTabItemProps> = ({
  wallet,
  activeWalletId,
  onSelect,
}) => {
  const isActive = activeWalletId === wallet.id;

  return (
    <div
      onClick={() => onSelect && onSelect(wallet.id)}
      className={`wallettab-item px-4 py-2 border-b-2 cursor-pointer ${
        isActive ? "border-blue-600" : "border-transparent"
      }`}
    >
      <p
        className={`text-base line-clamp-1 flex-1 font-medium ${
          isActive ? "text-blue-600" : "text-gray-500"
        }`}
      >
        {wallet.name}
      </p>
    </div>
  );
};
