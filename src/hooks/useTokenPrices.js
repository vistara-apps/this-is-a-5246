import { useState, useEffect } from 'react'
import { getTokensForChain } from '../config/tokens'

export function useTokenPrices(chainId) {
  const [prices, setPrices] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!chainId) {
      setLoading(false)
      return
    }

    const fetchPrices = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const tokens = getTokensForChain(chainId)
        const coingeckoIds = Object.values(tokens)
          .map(token => token.coingeckoId)
          .filter(Boolean)
          .join(',')

        if (!coingeckoIds) {
          setLoading(false)
          return
        }

        const response = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${coingeckoIds}&vs_currencies=usd&include_24hr_change=true`
        )
        
        if (!response.ok) {
          throw new Error('Failed to fetch prices')
        }

        const data = await response.json()
        const newPrices = {}

        // Map coingecko data back to token symbols
        Object.entries(tokens).forEach(([symbol, token]) => {
          if (token.coingeckoId && data[token.coingeckoId]) {
            newPrices[symbol] = {
              usd: data[token.coingeckoId].usd,
              change24h: data[token.coingeckoId].usd_24h_change || 0
            }
          } else {
            // Default price for stablecoins if API fails
            if (['USDC', 'USDT', 'DAI', 'USDbC'].includes(symbol)) {
              newPrices[symbol] = {
                usd: 1.0,
                change24h: 0
              }
            }
          }
        })

        setPrices(newPrices)
      } catch (err) {
        console.error('Failed to fetch token prices:', err)
        setError(err.message)
        
        // Fallback prices for stablecoins
        const tokens = getTokensForChain(chainId)
        const fallbackPrices = {}
        Object.keys(tokens).forEach(symbol => {
          if (['USDC', 'USDT', 'DAI', 'USDbC'].includes(symbol)) {
            fallbackPrices[symbol] = { usd: 1.0, change24h: 0 }
          } else if (symbol === 'WETH') {
            fallbackPrices[symbol] = { usd: 2000, change24h: 0 } // Rough ETH price
          }
        })
        setPrices(fallbackPrices)
      } finally {
        setLoading(false)
      }
    }

    fetchPrices()
    
    // Refresh prices every 30 seconds
    const interval = setInterval(fetchPrices, 30000)
    return () => clearInterval(interval)
  }, [chainId])

  return { prices, loading, error }
}

// Hook for calculating exchange rates between two tokens
export function useExchangeRate(chainId, fromToken, toToken) {
  const { prices } = useTokenPrices(chainId)
  
  const rate = prices[fromToken] && prices[toToken] 
    ? prices[fromToken].usd / prices[toToken].usd
    : 1

  return { rate, loading: !prices[fromToken] || !prices[toToken] }
}