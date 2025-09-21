import { useState, useCallback } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseUnits, formatUnits } from 'viem'
import { getToken } from '../config/tokens'

// Uniswap V3 Router ABI (simplified)
const UNISWAP_V3_ROUTER_ABI = [
  {
    inputs: [
      {
        components: [
          { name: 'tokenIn', type: 'address' },
          { name: 'tokenOut', type: 'address' },
          { name: 'fee', type: 'uint24' },
          { name: 'recipient', type: 'address' },
          { name: 'deadline', type: 'uint256' },
          { name: 'amountIn', type: 'uint256' },
          { name: 'amountOutMinimum', type: 'uint256' },
          { name: 'sqrtPriceLimitX96', type: 'uint160' }
        ],
        name: 'params',
        type: 'tuple'
      }
    ],
    name: 'exactInputSingle',
    outputs: [{ name: 'amountOut', type: 'uint256' }],
    type: 'function'
  }
]

// ERC20 ABI for approvals
const ERC20_ABI = [
  {
    constant: false,
    inputs: [
      { name: '_spender', type: 'address' },
      { name: '_value', type: 'uint256' }
    ],
    name: 'approve',
    outputs: [{ name: '', type: 'bool' }],
    type: 'function'
  },
  {
    constant: true,
    inputs: [
      { name: '_owner', type: 'address' },
      { name: '_spender', type: 'address' }
    ],
    name: 'allowance',
    outputs: [{ name: '', type: 'uint256' }],
    type: 'function'
  }
]

// Uniswap V3 Router addresses
const UNISWAP_V3_ROUTER_ADDRESSES = {
  1: '0xE592427A0AEce92De3Edee1F18E0157C05861564', // Ethereum
  8453: '0x2626664c2603336E57B271c5C0b26F421741e481' // Base
}

export function useSwap(chainId) {
  const { address } = useAccount()
  const [isSwapping, setIsSwapping] = useState(false)
  const [swapError, setSwapError] = useState(null)
  const [txHash, setTxHash] = useState(null)

  const { writeContract, data: hash, error: writeError } = useWriteContract()
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash,
  })

  const approveToken = useCallback(async (tokenAddress, amount) => {
    if (!address || !chainId) return

    const routerAddress = UNISWAP_V3_ROUTER_ADDRESSES[chainId]
    if (!routerAddress) {
      throw new Error(`Uniswap V3 not supported on chain ${chainId}`)
    }

    try {
      writeContract({
        address: tokenAddress,
        abi: ERC20_ABI,
        functionName: 'approve',
        args: [routerAddress, amount],
      })
    } catch (error) {
      throw new Error(`Approval failed: ${error.message}`)
    }
  }, [address, chainId, writeContract])

  const executeSwap = useCallback(async (fromTokenSymbol, toTokenSymbol, amountIn, slippageTolerance = 0.5) => {
    if (!address || !chainId) {
      throw new Error('Wallet not connected')
    }

    setIsSwapping(true)
    setSwapError(null)
    setTxHash(null)

    try {
      const fromToken = getToken(chainId, fromTokenSymbol)
      const toToken = getToken(chainId, toTokenSymbol)
      const routerAddress = UNISWAP_V3_ROUTER_ADDRESSES[chainId]

      if (!fromToken || !toToken) {
        throw new Error('Token not found')
      }

      if (!routerAddress) {
        throw new Error(`Uniswap V3 not supported on chain ${chainId}`)
      }

      // Convert amount to proper units
      const amountInWei = parseUnits(amountIn.toString(), fromToken.decimals)
      
      // Calculate minimum amount out with slippage
      // For stablecoins, assume 1:1 ratio with slippage
      const expectedAmountOut = parseUnits(amountIn.toString(), toToken.decimals)
      const amountOutMinimum = expectedAmountOut * BigInt(Math.floor((100 - slippageTolerance) * 100)) / BigInt(10000)

      // Set deadline to 20 minutes from now
      const deadline = Math.floor(Date.now() / 1000) + 1200

      // Use 0.3% fee tier (3000) - most common for stablecoins
      const fee = 3000

      const swapParams = {
        tokenIn: fromToken.address,
        tokenOut: toToken.address,
        fee,
        recipient: address,
        deadline,
        amountIn: amountInWei,
        amountOutMinimum,
        sqrtPriceLimitX96: 0 // No price limit
      }

      writeContract({
        address: routerAddress,
        abi: UNISWAP_V3_ROUTER_ABI,
        functionName: 'exactInputSingle',
        args: [swapParams],
      })

      if (hash) {
        setTxHash(hash)
      }

    } catch (error) {
      console.error('Swap failed:', error)
      setSwapError(error.message)
    } finally {
      setIsSwapping(false)
    }
  }, [address, chainId, writeContract, hash])

  // Get quote for swap (simplified - in production you'd use Uniswap SDK)
  const getQuote = useCallback(async (fromTokenSymbol, toTokenSymbol, amountIn) => {
    try {
      const fromToken = getToken(chainId, fromTokenSymbol)
      const toToken = getToken(chainId, toTokenSymbol)

      if (!fromToken || !toToken || !amountIn) {
        return null
      }

      // For stablecoins, use 1:1 ratio with small spread
      if (['USDC', 'USDT', 'DAI', 'USDbC'].includes(fromTokenSymbol) && 
          ['USDC', 'USDT', 'DAI', 'USDbC'].includes(toTokenSymbol)) {
        const spread = 0.001 // 0.1% spread
        return (parseFloat(amountIn) * (1 - spread)).toFixed(6)
      }

      // For other pairs, you would integrate with Uniswap quoter
      // This is a simplified implementation
      return (parseFloat(amountIn) * 0.999).toFixed(6)
    } catch (error) {
      console.error('Quote failed:', error)
      return null
    }
  }, [chainId])

  return {
    executeSwap,
    approveToken,
    getQuote,
    isSwapping: isSwapping || isConfirming,
    isConfirmed,
    swapError: swapError || writeError?.message,
    txHash: hash || txHash
  }
}