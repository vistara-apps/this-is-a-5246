import { useState } from 'react'
import { useChainId } from 'wagmi'
import { TokenSelector } from './TokenSelector'
import { RotateCcw } from 'lucide-react'
import { usePaymentContext } from '../hooks/usePaymentContext'
import { useSwap } from '../hooks/useSwap'

export function SwapForm({
  fromToken,
  toToken,
  fromAmount,
  toAmount,
  onFromTokenSelect,
  onToTokenSelect,
  onFromAmountChange,
  onSwapTokens,
  slippage = 0.5
}) {
  const chainId = useChainId()
  const [showFromSelector, setShowFromSelector] = useState(false)
  const [showToSelector, setShowToSelector] = useState(false)
  const { createSession } = usePaymentContext()
  
  const { 
    executeSwap, 
    isSwapping, 
    isConfirmed, 
    swapError, 
    txHash 
  } = useSwap(chainId)

  const handleSwap = async () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) return
    if (!fromToken || !toToken) return
    
    try {
      // Process micropayment first
      await createSession()
      
      // Execute the actual on-chain swap
      await executeSwap(
        fromToken.symbol,
        toToken.symbol,
        fromAmount,
        slippage
      )
      
      if (txHash) {
        alert(`Swap transaction submitted! Hash: ${txHash}`)
      }
    } catch (error) {
      console.error('Swap failed:', error)
      alert(`Swap failed: ${error.message}`)
    }
  }

  // Show success message when transaction is confirmed
  if (isConfirmed) {
    setTimeout(() => {
      alert('Swap completed successfully!')
      onFromAmountChange('')
    }, 1000)
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-text-secondary">From</span>
            <span className="text-sm text-text-secondary">Balance: {fromToken.balance}</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowFromSelector(true)}
              className="flex items-center space-x-2 bg-surface px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-blue-600">{fromToken.symbol.substring(0, 2)}</span>
              </div>
              <span className="font-medium">{fromToken.symbol}</span>
            </button>
            <input
              type="number"
              value={fromAmount}
              onChange={(e) => onFromAmountChange(e.target.value)}
              placeholder="0.00"
              className="flex-1 bg-transparent text-right text-lg font-medium placeholder-gray-400 border-none outline-none"
            />
          </div>
        </div>

        <button
          onClick={onSwapTokens}
          className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-surface border-4 border-bg rounded-full p-2 hover:bg-gray-50 transition-colors z-10"
        >
          <RotateCcw className="w-4 h-4 text-text-secondary" />
        </button>
      </div>

      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-text-secondary">To</span>
          <span className="text-sm text-text-secondary">Balance: {toToken.balance}</span>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowToSelector(true)}
            className="flex items-center space-x-2 bg-surface px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-green-600">{toToken.symbol.substring(0, 2)}</span>
            </div>
            <span className="font-medium">{toToken.symbol}</span>
          </button>
          <input
            type="number"
            value={toAmount}
            readOnly
            placeholder="0.00"
            className="flex-1 bg-transparent text-right text-lg font-medium placeholder-gray-400 border-none outline-none"
          />
        </div>
      </div>

      <button
        onClick={handleSwap}
        disabled={!fromAmount || parseFloat(fromAmount) <= 0 || isSwapping}
        className="w-full bg-primary text-white font-medium py-4 rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        {isSwapping ? 'Swapping...' : isConfirmed ? 'Swap Confirmed!' : 'Swap Tokens'}
      </button>

      {swapError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{swapError}</p>
        </div>
      )}

      {txHash && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-600">
            Transaction: <a 
              href={`${chainId === 1 ? 'https://etherscan.io' : 'https://basescan.org'}/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:no-underline"
            >
              {txHash.slice(0, 10)}...{txHash.slice(-8)}
            </a>
          </p>
        </div>
      )}

      {showFromSelector && (
        <TokenSelector
          onSelect={(token) => {
            onFromTokenSelect(token)
            setShowFromSelector(false)
          }}
          onClose={() => setShowFromSelector(false)}
        />
      )}

      {showToSelector && (
        <TokenSelector
          onSelect={(token) => {
            onToTokenSelect(token)
            setShowToSelector(false)
          }}
          onClose={() => setShowToSelector(false)}
        />
      )}
    </div>
  )
}