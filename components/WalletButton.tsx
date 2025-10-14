'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { Wallet } from 'lucide-react'
import { useState } from 'react'

export const WalletButton = () => {
  const { wallets, select, publicKey, disconnect, connecting } = useWallet()
  const [showMenu, setShowMenu] = useState(false)

  if (publicKey) {
    return (
      <button
        onClick={disconnect}
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center space-x-2"
      >
        <Wallet className="h-4 w-4" />
        <span>{publicKey.toString().slice(0, 4)}...{publicKey.toString().slice(-4)}</span>
      </button>
    )
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        disabled={connecting}
        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center space-x-2 disabled:opacity-50"
      >
        <Wallet className="h-4 w-4" />
        <span>{connecting ? 'Connecting...' : 'Connect Wallet'}</span>
      </button>
      {showMenu && (
        <div className="absolute top-full mt-2 right-0 bg-gray-900 border border-white/20 rounded-lg p-2 min-w-[200px] z-50">
          {wallets.filter(w => w.readyState === 'Installed').map((wallet) => (
            <button
              key={wallet.adapter.name}
              onClick={async () => {
                try {
                  select(wallet.adapter.name)
                  setShowMenu(false)
                  await wallet.adapter.connect()
                } catch (err) {
                  console.error('Connection error:', err)
                }
              }}
              className="w-full text-left px-4 py-2 text-white hover:bg-white/10 rounded flex items-center space-x-2"
            >
              {wallet.adapter.icon && <img src={wallet.adapter.icon} alt="" className="w-6 h-6" />}
              <span>{wallet.adapter.name}</span>
            </button>
          ))}
          {wallets.filter(w => w.readyState === 'Installed').length === 0 && (
            <div className="px-4 py-2 text-white/60 text-sm">No wallet installed</div>
          )}
        </div>
      )}
    </div>
  )
}