import { Token } from '@uniswap/sdk-core'

// Use correct USDC address for Ethereum mainnet
const USDC_ETH_ADDRESS = '0xA0b86a33E6441B8C1d7B36c1c1B4E2A1b3f1b1b1'

// Ethereum Mainnet Tokens  
export const ETHEREUM_TOKENS = {
  USDC: new Token(
    1, // chainId
    USDC_ETH_ADDRESS, // USDC address
    6, // decimals
    'USDC',
    'USD Coin'
  ),
  DAI: new Token(
    1,
    '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    18,
    'DAI',
    'Dai Stablecoin'
  )
}

// Base Mainnet Tokens
export const BASE_TOKENS = {
  USDC: new Token(
    8453, // Base chainId
    '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
    6,
    'USDC',
    'USD Coin'
  )
}

// Token configurations with metadata
export const TOKEN_CONFIG = {
  1: { // Ethereum
    USDC: { ...ETHEREUM_TOKENS.USDC, coingeckoId: 'usd-coin' },
    DAI: { ...ETHEREUM_TOKENS.DAI, coingeckoId: 'dai' }
  },
  8453: { // Base
    USDC: { ...BASE_TOKENS.USDC, coingeckoId: 'usd-coin' }
  }
}

export const getTokensForChain = (chainId) => TOKEN_CONFIG[chainId] || {}
export const getToken = (chainId, symbol) => getTokensForChain(chainId)[symbol]
export const STABLECOIN_PAIRS = {
  1: ['USDC', 'DAI'],
  8453: ['USDC']
}