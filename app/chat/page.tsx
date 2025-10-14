'use client'

import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { Send, Users, Hash } from 'lucide-react'
import { motion } from 'framer-motion'

interface Message {
  id: string
  user: string
  content: string
  timestamp: Date
  room: string
}

const rooms = [
  { id: 'general', name: 'General', icon: Hash },
  { id: 'nft-creators', name: 'NFT Creators', icon: Hash },
  { id: 'token-builders', name: 'Token Builders', icon: Hash },
  { id: 'solana-devs', name: 'Solana Devs', icon: Hash }
]

export default function Chat() {
  const [activeRoom, setActiveRoom] = useState('general')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      user: 'Explorer_Alice',
      content: 'Welcome to the Society of Explorers chat!',
      timestamp: new Date(),
      room: 'general'
    },
    {
      id: '2',
      user: 'CryptoBuilder',
      content: 'Just minted my first NFT using the platform. Amazing experience!',
      timestamp: new Date(),
      room: 'general'
    }
  ])

  const sendMessage = () => {
    if (!message.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      user: 'You',
      content: message,
      timestamp: new Date(),
      room: activeRoom
    }

    setMessages([...messages, newMessage])
    setMessage('')
  }

  const filteredMessages = messages.filter(msg => msg.room === activeRoom)

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-16 h-screen flex">
        {/* Sidebar */}
        <motion.div
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          className="w-64 glass border-r border-white/10 p-4"
        >
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Chat Rooms
            </h2>
            <div className="space-y-2">
              {rooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => setActiveRoom(room.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all flex items-center space-x-2 ${
                    activeRoom === room.id
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <room.icon className="h-4 w-4" />
                  <span>{room.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-4">
            <h3 className="text-white font-medium mb-2">Online Users</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-white/70">Explorer_Alice</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-white/70">CryptoBuilder</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-white/70">SolanaExplorer</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="glass border-b border-white/10 p-4">
            <h1 className="text-xl font-semibold text-white">
              #{rooms.find(r => r.id === activeRoom)?.name}
            </h1>
            <p className="text-white/60 text-sm">
              Connect with fellow Web3 explorers
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {filteredMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex space-x-3"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  {msg.user[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-white">{msg.user}</span>
                    <span className="text-xs text-white/50">
                      {msg.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-white/80">{msg.content}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message Input */}
          <div className="glass border-t border-white/10 p-4">
            <div className="flex space-x-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder={`Message #${rooms.find(r => r.id === activeRoom)?.name}`}
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-blue-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={sendMessage}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 hover:shadow-lg transition-all"
              >
                <Send className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}