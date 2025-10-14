'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Explore</span> the{' '}
            <span className="text-white">Web3</span>{' '}
            <span className="gradient-text">Frontier</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/70 mb-8 max-w-3xl mx-auto">
            Create NFTs and tokens on Solana, connect with fellow explorers, 
            and let our AI guide you through the blockchain universe.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/create-nft">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold flex items-center space-x-2 hover:shadow-lg hover:shadow-blue-500/25 transition-all"
              >
                <Sparkles className="h-5 w-5" />
                <span>Create NFT</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </Link>
            
            <Link href="/create-token">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass text-white px-8 py-4 rounded-lg font-semibold flex items-center space-x-2 hover:bg-white/20 transition-all"
              >
                <span>Create Token</span>
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full blur-3xl"></div>
            <div className="relative glass rounded-2xl p-8 max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">10K+</div>
                  <div className="text-white/70">NFTs Created</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400">5K+</div>
                  <div className="text-white/70">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-400">1M+</div>
                  <div className="text-white/70">Tokens Minted</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}