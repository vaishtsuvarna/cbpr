import React from "react";

// Wallet type
type Wallet = {
  id: string;
  name: string;
  subtype: string;
  balance: number;
};

type WalletInfoProps = {
  wallet: Wallet;
  type?: "card" | "full";
  isActive?: boolean;
  onClick?: () => void;
};

const WalletInfo: React.FC<WalletInfoProps> = ({
  wallet,
  type = "card",
  isActive = false,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-3 p-3 border rounded-lg 
        ${type === "card" ? "cursor-pointer hover:shadow-md" : ""} 
        ${isActive ? "border-blue-700 shadow-sm" : "border-gray-200"}`
      }
    >
      {/* Icon */}
      <figure className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100">
        <img
          src="/icons/connect-bank.svg"
          width={20}
          height={20}
          alt={wallet.subtype}
          className="m-2 min-w-5"
        />
      </figure>

      {/* Wallet details */}
      <div className="flex w-full flex-1 flex-col justify-center gap-1">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-bold text-blue-900 flex-1 line-clamp-1">
            {wallet.name}
          </h2>
          {type === "full" && (
            <p className="text-xs rounded-full px-2 py-1 bg-blue-50 text-blue-600 font-medium">
              {wallet.subtype}
            </p>
          )}
        </div>

        <p className="text-sm font-medium text-blue-700">
          ${wallet.balance.toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default WalletInfo;
