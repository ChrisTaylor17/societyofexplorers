# Society of Explorers

A professional Web3 platform for creating NFTs and tokens on Solana, featuring real-time chat and AI-powered guidance.

## 🚀 Features

- **NFT Creation**: Mint unique digital assets with metadata and attributes
- **Token Launch**: Create custom SPL tokens with configurable parameters
- **Real-time Chat**: Connect with the Web3 community in themed chat rooms
- **AI Assistant**: Get step-by-step guidance for blockchain interactions
- **Wallet Integration**: Seamless connection with Phantom and Solflare wallets
- **Responsive Design**: Beautiful glassmorphism UI optimized for all devices

## 🛠 Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom Web3 theme
- **Blockchain**: Solana Web3.js, SPL Token
- **Wallet**: Solana Wallet Adapter
- **Backend**: Node.js, Express, Socket.IO
- **Database**: MongoDB (for chat and user data)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js 18+ installed
- MongoDB running locally or connection string to MongoDB Atlas
- Solana CLI (optional, for advanced blockchain interactions)
- A Solana wallet (Phantom or Solflare) for testing

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd society-of-explorers
npm install
```

### 2. Environment Setup

Create a `.env.local` file in the root directory:

```env
# Solana Configuration
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
NEXT_PUBLIC_SOLANA_NETWORK=devnet

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/society-of-explorers

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000

# AI Configuration (Optional)
OPENAI_API_KEY=your_openai_key_here
```

### 3. Start the Development Servers

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend:**
```bash
npm run server
```

### 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🔧 Development Setup in VS Code

### Recommended Extensions

The project includes VS Code extension recommendations in `.vscode/extensions.json`:

- Tailwind CSS IntelliSense
- Prettier - Code formatter
- TypeScript and JavaScript Language Features
- Auto Rename Tag
- Path Intellisense

### Install Extensions

```bash
code --install-extension bradlc.vscode-tailwindcss
code --install-extension esbenp.prettier-vscode
```

## 🌐 Solana Integration

### Wallet Connection

The app supports multiple Solana wallets:
- Phantom Wallet
- Solflare Wallet

### Network Configuration

- **Development**: Solana Devnet (default)
- **Testing**: Solana Testnet
- **Production**: Solana Mainnet

To switch networks, update the `NEXT_PUBLIC_SOLANA_RPC_URL` in your environment file.

### Getting Devnet SOL

For testing, get free devnet SOL:
```bash
solana airdrop 2 <your-wallet-address> --url devnet
```

## 🎨 Customization

### Theme Colors

The project uses a custom Tailwind theme with Web3-inspired colors:

```javascript
// tailwind.config.js
colors: {
  primary: { 50: '#f0f9ff', 500: '#3b82f6', 600: '#2563eb' },
  secondary: { 500: '#8b5cf6', 600: '#7c3aed' },
  accent: { 500: '#06b6d4', 600: '#0891b2' }
}
```

### Adding New Features

1. **New Pages**: Add to `app/` directory following Next.js 14 app router structure
2. **Components**: Add reusable components to `components/` directory
3. **Utilities**: Add helper functions to `utils/` or `lib/` directories
4. **API Routes**: Add backend routes to `server/routes/`

## 🔐 Security Best Practices

- Never store private keys in the application
- All transactions require user approval through wallet
- Input validation on all forms
- Secure API endpoints with proper authentication
- Environment variables for sensitive configuration

## 🚀 Deployment

### Frontend (Vercel)

```bash
npm run build
# Deploy to Vercel
vercel --prod
```

### Backend (Railway/Heroku)

```bash
# Add to package.json
"scripts": {
  "start": "node server/index.js"
}

# Deploy to your preferred platform
```

### Environment Variables for Production

Update your production environment with:
- `NEXT_PUBLIC_SOLANA_RPC_URL`: Mainnet RPC endpoint
- `MONGODB_URI`: Production MongoDB connection
- `NEXT_PUBLIC_API_URL`: Production API URL

## 📱 Mobile Responsiveness

The application is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🤖 AI Assistant

The AI assistant provides:
- Step-by-step NFT creation guidance
- Token launch recommendations
- Blockchain interaction help
- Real-time transaction assistance

To integrate with a real AI service, update the `utils/ai.ts` file with your preferred AI API.

## 🛠 Troubleshooting

### Common Issues

1. **Wallet Connection Failed**
   - Ensure wallet extension is installed
   - Check network configuration
   - Clear browser cache

2. **Transaction Failed**
   - Verify sufficient SOL balance
   - Check network status
   - Confirm transaction parameters

3. **Chat Not Working**
   - Ensure backend server is running
   - Check Socket.IO connection
   - Verify MongoDB connection

### Debug Mode

Enable debug logging:
```javascript
// Add to your component
console.log('Debug info:', { wallet, connection, transaction })
```

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Join our Discord community
- Check the documentation wiki

---

**Built with ❤️ for the Web3 community**