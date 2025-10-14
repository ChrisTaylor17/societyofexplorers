'use client'

import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { useWallet } from '@solana/wallet-adapter-react'
import { User, Wallet, Trophy, Activity } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Profile() {
  const { publicKey, connected } = useWallet()
  const [activeTab, setActiveTab] = useState('overview')

  const mockData = {
    nftsCreated: 12,
    tokensLaunched: 3,
    totalVolume: '45.7 SOL',
    achievements: [
      { name: 'First NFT', description: 'Created your first NFT', earned: true },
      { name: 'Token Creator', description: 'Launched your first token', earned: true },
      { name: 'Community Builder', description: 'Active in chat for 30 days', earned: false },
      { name: 'Explorer Elite', description: 'Created 50+ NFTs', earned: false }
    ],
    recentActivity: [
      { type: 'NFT Created', name: 'Cosmic Explorer #123', time: '2 hours ago' },
      { type: 'Token Launched', name: 'EXPLORE Token', time: '1 day ago' },
      { type: 'Chat Message', name: 'Posted in #general', time: '3 hours ago' }
    ]
  }

  if (!connected) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-xl p-12"
            >
              <Wallet className="h-16 w-16 text-white/50 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-white mb-4">Connect Your Wallet</h1>
              <p className="text-white/70">
                Please connect your Solana wallet to view your profile and activity.
              </p>
            </motion.div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-8 mb-8"
          >
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold text-white mb-2">Explorer Profile</h1>
                <p className="text-white/70 font-mono text-sm">
                  {publicKey?.toString().slice(0, 8)}...{publicKey?.toString().slice(-8)}
                </p>
                <div className="flex flex-wrap gap-4 mt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{mockData.nftsCreated}</div>
                    <div className="text-white/60 text-sm">NFTs Created</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">{mockData.tokensLaunched}</div>
                    <div className="text-white/60 text-sm">Tokens Launched</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-cyan-400">{mockData.totalVolume}</div>
                    <div className="text-white/60 text-sm">Total Volume</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex space-x-1 mb-8">
            {[
              { id: 'overview', name: 'Overview', icon: User },
              { id: 'achievements', name: 'Achievements', icon: Trophy },
              { id: 'activity', name: 'Activity', icon: Activity }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass rounded-xl p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Recent NFTs</h2>
                  <div className="space-y-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center space-x-3 p-3 bg-white/5 rounded-lg">
                        <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg"></div>
                        <div>
                          <div className="text-white font-medium">Cosmic Explorer #{i}</div>
                          <div className="text-white/60 text-sm">Created 2 days ago</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass rounded-xl p-6">
                  <h2 className="text-xl font-semibold text-white mb-4">Token Portfolio</h2>
                  <div className="space-y-3">
                    {[
                      { name: 'EXPLORE', balance: '1,000', value: '12.5 SOL' },
                      { name: 'COSMIC', balance: '500', value: '8.2 SOL' },
                      { name: 'QUEST', balance: '2,000', value: '15.7 SOL' }
                    ].map((token) => (
                      <div key={token.name} className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                        <div>
                          <div className="text-white font-medium">{token.name}</div>
                          <div className="text-white/60 text-sm">{token.balance} tokens</div>
                        </div>
                        <div className="text-right">
                          <div className="text-white">{token.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'achievements' && (
              <div className="glass rounded-xl p-6">
                <h2 className="text-xl font-semibold text-white mb-6">Achievements</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockData.achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${
                        achievement.earned
                          ? 'bg-yellow-500/10 border-yellow-500/30'
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Trophy className={`h-8 w-8 ${achievement.earned ? 'text-yellow-400' : 'text-white/30'}`} />
                        <div>
                          <h3 className={`font-semibold ${achievement.earned ? 'text-yellow-400' : 'text-white/60'}`}>
                            {achievement.name}
                          </h3>
                          <p className="text-white/60 text-sm">{achievement.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'activity' && (
              <div className="glass rounded-xl p-6">
                <h2 className="text-xl font-semibold text-white mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  {mockData.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg">
                      <Activity className="h-5 w-5 text-blue-400" />
                      <div className="flex-1">
                        <div className="text-white font-medium">{activity.type}</div>
                        <div className="text-white/70">{activity.name}</div>
                      </div>
                      <div className="text-white/60 text-sm">{activity.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  )
}