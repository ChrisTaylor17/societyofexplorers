// AI Assistant utility functions

export interface AIMessage {
  role: 'user' | 'assistant'
  content: string
  timestamp?: Date
}

export interface AIResponse {
  message: string
  suggestions?: string[]
  actions?: AIAction[]
}

export interface AIAction {
  type: 'create_nft' | 'create_token' | 'connect_wallet' | 'navigate'
  label: string
  data?: any
}

// Mock AI responses for different contexts
const contextResponses = {
  nft_creation: [
    "I'll help you create an NFT! First, let's upload your image and add some metadata.",
    "Great choice! NFTs on Solana are fast and affordable. What kind of NFT are you creating?",
    "I can guide you through each step. Would you like me to suggest some popular NFT attributes?"
  ],
  token_creation: [
    "Let's launch your token! I'll help you set the right parameters for your use case.",
    "Token creation on Solana is straightforward. What's the purpose of your token?",
    "I can help you choose the optimal supply and decimal settings for your token."
  ],
  wallet_connection: [
    "To get started, you'll need to connect a Solana wallet like Phantom or Solflare.",
    "Connecting your wallet is secure and gives you full control over your transactions.",
    "Once connected, I can help you with transactions and check your balance."
  ],
  general: [
    "I'm here to help you explore Web3! What would you like to create today?",
    "Welcome to the Society of Explorers! I can help with NFTs, tokens, and blockchain interactions.",
    "Feel free to ask me anything about Solana, NFTs, or token creation!"
  ]
}

// Analyze user message to determine context
export function analyzeMessage(message: string): string {
  const lowerMessage = message.toLowerCase()
  
  if (lowerMessage.includes('nft') || lowerMessage.includes('mint')) {
    return 'nft_creation'
  }
  if (lowerMessage.includes('token') || lowerMessage.includes('launch')) {
    return 'token_creation'
  }
  if (lowerMessage.includes('wallet') || lowerMessage.includes('connect')) {
    return 'wallet_connection'
  }
  
  return 'general'
}

// Generate AI response based on context
export function generateAIResponse(message: string, context?: string): AIResponse {
  const messageContext = context || analyzeMessage(message)
  const responses = contextResponses[messageContext as keyof typeof contextResponses] || contextResponses.general
  
  const randomResponse = responses[Math.floor(Math.random() * responses.length)]
  
  // Generate contextual suggestions
  const suggestions = getSuggestions(messageContext)
  
  // Generate possible actions
  const actions = getActions(messageContext)
  
  return {
    message: randomResponse,
    suggestions,
    actions
  }
}

// Get contextual suggestions
function getSuggestions(context: string): string[] {
  const suggestionMap = {
    nft_creation: [
      "Upload an image",
      "Add metadata",
      "Set attributes",
      "Preview NFT"
    ],
    token_creation: [
      "Set token supply",
      "Choose decimals",
      "Configure features",
      "Launch token"
    ],
    wallet_connection: [
      "Connect Phantom",
      "Connect Solflare",
      "Check balance",
      "View transactions"
    ],
    general: [
      "Create NFT",
      "Launch token",
      "Join chat",
      "View profile"
    ]
  }
  
  return suggestionMap[context as keyof typeof suggestionMap] || suggestionMap.general
}

// Get possible actions
function getActions(context: string): AIAction[] {
  const actionMap = {
    nft_creation: [
      { type: 'create_nft' as const, label: 'Start NFT Creation' },
      { type: 'navigate' as const, label: 'Go to NFT Creator', data: { path: '/create-nft' } }
    ],
    token_creation: [
      { type: 'create_token' as const, label: 'Start Token Creation' },
      { type: 'navigate' as const, label: 'Go to Token Creator', data: { path: '/create-token' } }
    ],
    wallet_connection: [
      { type: 'connect_wallet' as const, label: 'Connect Wallet' }
    ],
    general: [
      { type: 'navigate' as const, label: 'Explore Features', data: { path: '/' } }
    ]
  }
  
  return actionMap[context as keyof typeof actionMap] || []
}

// Process AI action
export function processAIAction(action: AIAction): void {
  switch (action.type) {
    case 'navigate':
      if (action.data?.path) {
        window.location.href = action.data.path
      }
      break
    case 'connect_wallet':
      // Trigger wallet connection modal
      console.log('Triggering wallet connection...')
      break
    case 'create_nft':
      window.location.href = '/create-nft'
      break
    case 'create_token':
      window.location.href = '/create-token'
      break
    default:
      console.log('Unknown action type:', action.type)
  }
}

// Format AI message for display
export function formatAIMessage(message: string): string {
  // Add any formatting logic here (e.g., markdown parsing, link detection)
  return message
}

// Check if message needs wallet connection
export function requiresWalletConnection(message: string): boolean {
  const walletRequiredKeywords = ['mint', 'create', 'launch', 'transaction', 'balance']
  return walletRequiredKeywords.some(keyword => 
    message.toLowerCase().includes(keyword)
  )
}