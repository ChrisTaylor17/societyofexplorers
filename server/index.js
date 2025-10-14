const express = require('express')
const http = require('http')
const socketIo = require('socket.io')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
const server = http.createServer(app)
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
})

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB connection (replace with your connection string)
mongoose.connect('mongodb://localhost:27017/society-of-explorers', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).catch(err => console.log('MongoDB connection error:', err))

// Socket.IO for real-time chat
io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  socket.on('join-room', (room) => {
    socket.join(room)
    console.log(`User ${socket.id} joined room ${room}`)
  })

  socket.on('send-message', (data) => {
    io.to(data.room).emit('receive-message', {
      id: Date.now().toString(),
      user: data.user,
      content: data.content,
      timestamp: new Date(),
      room: data.room
    })
  })

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id)
  })
})

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Society of Explorers API is running' })
})

// NFT Routes
app.post('/api/nft/create', async (req, res) => {
  try {
    // Mock NFT creation - replace with actual Solana integration
    const { name, description, image, attributes } = req.body
    
    // Simulate NFT minting process
    const mockNFT = {
      id: Date.now().toString(),
      name,
      description,
      image,
      attributes,
      mintAddress: 'mock_mint_address_' + Date.now(),
      creator: req.body.creator || 'mock_creator',
      createdAt: new Date()
    }
    
    res.json({ success: true, nft: mockNFT })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
})

// Token Routes
app.post('/api/token/create', async (req, res) => {
  try {
    // Mock token creation - replace with actual Solana integration
    const { name, symbol, description, supply, decimals, mintable, freezable } = req.body
    
    const mockToken = {
      id: Date.now().toString(),
      name,
      symbol,
      description,
      supply,
      decimals,
      mintable,
      freezable,
      mintAddress: 'mock_token_address_' + Date.now(),
      creator: req.body.creator || 'mock_creator',
      createdAt: new Date()
    }
    
    res.json({ success: true, token: mockToken })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
})

// AI Assistant Routes
const OpenAI = require('openai').default
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

app.post('/api/ai/chat', async (req, res) => {
  try {
    const { message } = req.body
    
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a helpful Web3 assistant for the Society of Explorers platform. Help users create NFTs and tokens on Solana, explain blockchain concepts, and guide them through transactions. Be concise and friendly.' },
        { role: 'user', content: message }
      ],
      max_tokens: 150
    })
    
    res.json({ 
      success: true, 
      response: completion.choices[0].message.content
    })
  } catch (error) {
    res.status(500).json({ success: false, error: error.message })
  }
})

const PORT = process.env.PORT || 5001

server.listen(PORT, () => {
  console.log(`Society of Explorers server running on port ${PORT}`)
})