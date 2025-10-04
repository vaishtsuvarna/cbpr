import Image from 'next/image'
import React from 'react'

type WalletCardProps = {
  walletName: string
  balance: string
  userName: string
  walletId: string
  showBalance?: boolean
}

const WalletCard = ({ walletName, balance, userName, walletId, showBalance = true }: WalletCardProps) => {
  return (
    <div className="flex flex-col">
      <div className="bank-card">
        <div className="bank-card_content">
          <div>
            <h1 className="text-16 font-semibold text-white">
              {walletName}
            </h1>
            {showBalance && (
              <p className="font-ibm-plex-serif font-black text-white">
                {balance}
              </p>
            )}
          </div>

          <article className="flex flex-col gap-2">
            <div className="flex justify-between">
              <h1 className="text-12 font-semibold text-white">
                {userName}
              </h1>
              <h2 className="text-12 font-semibold text-white">
                ●● / ●●
              </h2>
            </div>
            <p className="text-14 font-semibold tracking-[1.1px] text-white">
              Wallet ID: <span className="text-16">{walletId}</span>
            </p>
          </article>
        </div>

        <div className="bank-card_icon">
          <Image 
            src="/icons/Paypass.svg"
            width={20}
            height={24}
            alt="pay"
          />
          <Image 
            src="/icons/mastercard.svg"
            width={45}
            height={32}
            alt="mastercard"
            className="ml-5"
          />
        </div>

        <Image 
          src="/icons/lines.png"
          width={316}
          height={190}
          alt="lines"
          className="absolute top-0 left-0"
        />
      </div>
    </div>
  )
}

export default WalletCard
