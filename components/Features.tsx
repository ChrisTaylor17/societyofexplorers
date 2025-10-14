'use client'

import { motion } from 'framer-motion'
import { Palette, Coins, MessageCircle, Bot } from 'lucide-react'

const features = [
  {
    icon: Palette,
    title: 'NFT Creation',
    description: 'Mint unique NFTs on Solana with our intuitive interface and AI guidance.',
    color: 'from-pink-500 to-rose-500'
  },
  {
    icon: Coins,
    title: 'Token Launch',
    description: 'Create and deploy custom tokens with configurable parameters and smart contracts.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: MessageCircle,
    title: 'Community Chat',
    description: 'Connect with fellow explorers in real-time chat rooms and private messages.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Bot,
    title: 'AI Assistant',
    description: 'Get step-by-step guidance and execute blockchain transactions with AI help.',
    color: 'from-blue-500 to-cyan-500'
  }
]

export const Features = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Everything you need to explore, create, and thrive in the Web3 ecosystem
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-white/70">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}