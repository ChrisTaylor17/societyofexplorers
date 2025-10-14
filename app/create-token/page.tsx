'use client'

import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { useWallet } from '@solana/wallet-adapter-react'
import { Coins, Rocket } from 'lucide-react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

export default function CreateToken() {
  const { connected } = useWallet()
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    description: '',
    supply: '',
    decimals: '9',
    mintable: true,
    freezable: false
  })

  const createToken = async () => {
    if (!connected) {
      toast.error('Please connect your wallet first')
      return
    }
    
    toast.success('Token creation initiated! (Demo)')
    // Actual Solana token creation logic would go here
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Launch Your Token</span>
            </h1>
            <p className="text-xl text-white/70">
              Create custom tokens on Solana with advanced features
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-xl p-8"
          >
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/80 mb-2">Token Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                    placeholder="e.g., Explorer Coin"
                  />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Symbol</label>
                  <input
                    type="text"
                    value={formData.symbol}
                    onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                    placeholder="e.g., EXP"
                    maxLength={10}
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/80 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                  placeholder="Describe your token's purpose and utility"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/80 mb-2">Total Supply</label>
                  <input
                    type="number"
                    value={formData.supply}
                    onChange={(e) => setFormData({ ...formData, supply: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
                    placeholder="1000000"
                  />
                </div>
                <div>
                  <label className="block text-white/80 mb-2">Decimals</label>
                  <select
                    value={formData.decimals}
                    onChange={(e) => setFormData({ ...formData, decimals: e.target.value })}
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-400"
                  >
                    {[0, 2, 6, 8, 9].map(num => (
                      <option key={num} value={num} className="bg-gray-800">{num}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Token Features</h3>
                
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <div>
                    <h4 className="text-white font-medium">Mintable</h4>
                    <p className="text-white/60 text-sm">Allow creating additional tokens after launch</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.mintable}
                      onChange={(e) => setFormData({ ...formData, mintable: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <div>
                    <h4 className="text-white font-medium">Freezable</h4>
                    <p className="text-white/60 text-sm">Allow freezing token accounts</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.freezable}
                      onChange={(e) => setFormData({ ...formData, freezable: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <h4 className="text-blue-400 font-medium mb-2">Token Preview</h4>
                <div className="space-y-1 text-sm">
                  <p className="text-white">Name: {formData.name || 'Token Name'}</p>
                  <p className="text-white">Symbol: {formData.symbol || 'SYMBOL'}</p>
                  <p className="text-white">Supply: {formData.supply ? Number(formData.supply).toLocaleString() : '0'}</p>
                  <p className="text-white">Decimals: {formData.decimals}</p>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={createToken}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:shadow-lg transition-all"
              >
                <Rocket className="h-5 w-5" />
                <span>Launch Token</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}