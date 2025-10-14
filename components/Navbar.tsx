'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Compass, Menu, X } from 'lucide-react'
import { WalletButton } from './WalletButton'

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <Compass className="h-8 w-8 text-blue-400 animate-pulse" />
            <span className="text-xl font-bold gradient-text">Society of Explorers</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/create-nft" className="text-white/80 hover:text-white transition-colors">
              Create NFT
            </Link>
            <Link href="/create-token" className="text-white/80 hover:text-white transition-colors">
              Create Token
            </Link>
            <Link href="/chat" className="text-white/80 hover:text-white transition-colors">
              Chat
            </Link>
            <Link href="/profile" className="text-white/80 hover:text-white transition-colors">
              Profile
            </Link>
            <WalletButton />
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/20 rounded-lg mt-2">
              <Link href="/create-nft" className="block px-3 py-2 text-white/80 hover:text-white">
                Create NFT
              </Link>
              <Link href="/create-token" className="block px-3 py-2 text-white/80 hover:text-white">
                Create Token
              </Link>
              <Link href="/chat" className="block px-3 py-2 text-white/80 hover:text-white">
                Chat
              </Link>
              <Link href="/profile" className="block px-3 py-2 text-white/80 hover:text-white">
                Profile
              </Link>
              <div className="px-3 py-2">
                <WalletButton />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}