import { useState, useEffect } from 'react'
import { useAccount, useBalance, useReadContract } from 'wagmi'
import { getToken, getTokensForChain } from '../config/tokens'
import { formatUnits } from 'viem'

// ERC-20 ABI for balance queries
const ERC20_ABI = [
  {
    constant: true,
    inputs: [{ name: '_owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: 'balance', type: 'uint256' }],
    type: 'function'
  }
]

export function useTokenBalances(chainId) {
  const { address } = useAccount()
  const [balances, setBalances] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Get ETH balance for native token
  const { data: ethBalance } = useBalance({
    address,
    chainId
  })

  useEffect(() => {
    if (!address || !chainId) {
      setBalances({})
      setLoading(false)
      return
    }

    const fetchBalances = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const tokens = getTokensForChain(chainId)
        const newBalances = {}

        // Add ETH/native token balance
        if (ethBalance) {
          newBalances.ETH = {
            symbol: chainId === 8453 ? 'ETH' : 'ETH',
            name: 'Ethereum',
            balance: parseFloat(formatUnits(ethBalance.value, 18)).toFixed(6),
            raw: ethBalance.value,
            decimals: 18
          }
        }

        // Fetch ERC-20 token balances
        const balancePromises = Object.entries(tokens).map(async ([symbol, token]) => {
          try {
            const response = await fetch(`https://api.etherscan.io/api?module=account&action=tokenbalance&contractaddress=${token.address}&address=${address}&tag=latest&apikey=YourApiKeyToken`)
            const data = await response.json()
            
            if (data.status === '1') {
              const balance = data.result
              const formattedBalance = parseFloat(formatUnits(BigInt(balance), token.decimals)).toFixed(6)
              
              return {
                symbol,
                balance: {
                  symbol: token.symbol,
                  name: token.name,
                  balance: formattedBalance,
                  raw: BigInt(balance),
                  decimals: token.decimals,
                  address: token.address
                }
              }
            }
          } catch (err) {
            console.warn(`Failed to fetch balance for ${symbol}:`, err)
          }
          
          return {
            symbol,
            balance: {
              symbol: token.symbol,
              name: token.name,
              balance: '0.000000',
              raw: BigInt(0),
              decimals: token.decimals,
              address: token.address
            }
          }
        })

        const balanceResults = await Promise.all(balancePromises)
        balanceResults.forEach(({ symbol, balance }) => {
          newBalances[symbol] = balance
        })

        setBalances(newBalances)
      } catch (err) {
        console.error('Failed to fetch token balances:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchBalances()
  }, [address, chainId, ethBalance])

  return { balances, loading, error, refetch: () => window.location.reload() }
}

// Hook for individual token balance
export function useTokenBalance(chainId, tokenSymbol) {
  const { address } = useAccount()
  const token = getToken(chainId, tokenSymbol)
  
  const { data: balance, isLoading, error, refetch } = useReadContract({
    address: token?.address,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: [address],
    enabled: !!address && !!token?.address && tokenSymbol !== 'ETH',
    chainId
  })

  // For ETH balance
  const { data: ethBalance } = useBalance({
    address,
    chainId,
    enabled: tokenSymbol === 'ETH'
  })

  const formattedBalance = token && balance 
    ? parseFloat(formatUnits(balance, token.decimals)).toFixed(6)
    : ethBalance && tokenSymbol === 'ETH'
    ? parseFloat(formatUnits(ethBalance.value, 18)).toFixed(6)
    : '0.000000'

  return {
    balance: formattedBalance,
    raw: balance || ethBalance?.value || BigInt(0),
    loading: isLoading,
    error,
    refetch
  }
}