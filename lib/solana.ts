import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js'
import { createMint, getOrCreateAssociatedTokenAccount, mintTo, TOKEN_PROGRAM_ID } from '@solana/spl-token'

// Solana connection configuration
export const connection = new Connection(
  process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.devnet.solana.com',
  'confirmed'
)

// NFT Metadata structure
export interface NFTMetadata {
  name: string
  description: string
  image: string
  attributes: Array<{
    trait_type: string
    value: string
  }>
}

// Token creation parameters
export interface TokenParams {
  name: string
  symbol: string
  description: string
  supply: number
  decimals: number
  mintable: boolean
  freezable: boolean
}

// Create NFT function (simplified - would use Metaplex in production)
export async function createNFT(
  wallet: any,
  metadata: NFTMetadata
): Promise<string> {
  try {
    if (!wallet.publicKey) throw new Error('Wallet not connected')
    
    // In a real implementation, you would:
    // 1. Upload metadata to IPFS/Arweave
    // 2. Create mint account
    // 3. Create metadata account using Metaplex
    // 4. Mint the NFT to the creator
    
    // Mock implementation
    console.log('Creating NFT with metadata:', metadata)
    
    // Simulate transaction
    const mockMintAddress = 'mock_nft_mint_' + Date.now()
    
    return mockMintAddress
  } catch (error) {
    console.error('Error creating NFT:', error)
    throw error
  }
}

// Create Token function
export async function createToken(
  wallet: any,
  params: TokenParams
): Promise<string> {
  try {
    if (!wallet.publicKey) throw new Error('Wallet not connected')
    
    // In a real implementation, you would:
    // 1. Create mint account with specified decimals
    // 2. Set mint authority based on mintable parameter
    // 3. Set freeze authority based on freezable parameter
    // 4. Mint initial supply to creator
    
    // Mock implementation
    console.log('Creating token with params:', params)
    
    // Simulate mint creation
    const mockMintAddress = 'mock_token_mint_' + Date.now()
    
    return mockMintAddress
  } catch (error) {
    console.error('Error creating token:', error)
    throw error
  }
}

// Get wallet balance
export async function getWalletBalance(publicKey: PublicKey): Promise<number> {
  try {
    const balance = await connection.getBalance(publicKey)
    return balance / LAMPORTS_PER_SOL
  } catch (error) {
    console.error('Error getting wallet balance:', error)
    return 0
  }
}

// Validate Solana address
export function isValidSolanaAddress(address: string): boolean {
  try {
    new PublicKey(address)
    return true
  } catch {
    return false
  }
}

// Format Solana address for display
export function formatAddress(address: string, length: number = 8): string {
  if (!address) return ''
  if (address.length <= length * 2) return address
  return `${address.slice(0, length)}...${address.slice(-length)}`
}

// Transaction confirmation helper
export async function confirmTransaction(signature: string): Promise<boolean> {
  try {
    const confirmation = await connection.confirmTransaction(signature, 'confirmed')
    return !confirmation.value.err
  } catch (error) {
    console.error('Error confirming transaction:', error)
    return false
  }
}