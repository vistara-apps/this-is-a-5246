import { useState, useEffect } from 'react'
import { useChainId, useAccount } from 'wagmi'
import { TokenSelector } from './TokenSelector'
import { SlippageSlider } from './SlippageSlider'
import { SwapForm } from './SwapForm'
import { Settings, RotateCcw } from 'lucide-react'
import { getTokensForChain, STABLECOIN_PAIRS } from '../config/tokens'
import { useTokenBalances } from '../hooks/useTokenBalances'
import { useExchangeRate } from '../hooks/useTokenPrices'

export function SwapInterface() {
  const chainId = useChainId()
  const { address } = useAccount()
  const { balances } = useTokenBalances(chainId)
  
  // Initialize with default tokens for current chain
  const [fromToken, setFromToken] = useState(null)
  const [toToken, setToToken] = useState(null)
  const [fromAmount, setFromAmount] = useState('')
  const [toAmount, setToAmount] = useState('')
  const [slippage, setSlippage] = useState(0.5)
  const [showSettings, setShowSettings] = useState(false)

  // Get exchange rate between tokens
  const { rate, loading: rateLoading } = useExchangeRate(
    chainId, 
    fromToken?.symbol, 
    toToken?.symbol
  )

  // Initialize default tokens when chain changes
  useEffect(() => {
    if (chainId) {
      const availableTokens = getTokensForChain(chainId)
      const stablecoins = STABLECOIN_PAIRS[chainId] || []
      
      if (stablecoins.length >= 2) {
        const defaultFrom = availableTokens[stablecoins[0]]
        const defaultTo = availableTokens[stablecoins[1]]
        
        if (defaultFrom && defaultTo) {
          setFromToken({
            symbol: defaultFrom.symbol,
            name: defaultFrom.name,
            balance: balances[defaultFrom.symbol]?.balance || '0.000000',
            address: defaultFrom.address
          })
          setToToken({
            symbol: defaultTo.symbol,
            name: defaultTo.name,
            balance: balances[defaultTo.symbol]?.balance || '0.000000',
            address: defaultTo.address
          })
        }
      }
    }
  }, [chainId, balances])

  // Update token balances when they change
  useEffect(() => {
    if (fromToken && balances[fromToken.symbol]) {
      setFromToken(prev => ({
        ...prev,
        balance: balances[fromToken.symbol].balance
      }))
    }
    if (toToken && balances[toToken.symbol]) {
      setToToken(prev => ({
        ...prev,
        balance: balances[toToken.symbol].balance
      }))
    }
  }, [balances, fromToken?.symbol, toToken?.symbol])

  const handleSwapTokens = () => {
    const tempToken = fromToken
    setFromToken(toToken)
    setToToken(tempToken)
    setFromAmount(toAmount)
    setToAmount(fromAmount)
  }

  const handleFromAmountChange = (value) => {
    setFromAmount(value)
    if (value && rate && !rateLoading) {
      setToAmount((parseFloat(value) * rate).toFixed(6))
    } else {
      setToAmount('')
    }
  }

  // Show loading state if tokens aren't initialized
  if (!fromToken || !toToken) {
    return (
      <div className="py-6">
        <div className="bg-surface rounded-xl shadow-card p-6 text-center">
          <p className="text-text-secondary">
            {!address ? 'Please connect your wallet to continue' : 'Loading tokens...'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="py-6">
      <div className="bg-surface rounded-xl shadow-card p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-text-primary">Swap Stablecoins</h2>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        {showSettings && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <SlippageSlider value={slippage} onChange={setSlippage} />
          </div>
        )}

        <SwapForm
          fromToken={fromToken}
          toToken={toToken}
          fromAmount={fromAmount}
          toAmount={toAmount}
          onFromTokenSelect={setFromToken}
          onToTokenSelect={setToToken}
          onFromAmountChange={handleFromAmountChange}
          onSwapTokens={handleSwapTokens}
          slippage={slippage}
        />

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-text-secondary">Exchange Rate</span>
            <span className="text-text-primary">
              {rateLoading ? 'Loading...' : `1 ${fromToken.symbol} = ${rate.toFixed(6)} ${toToken.symbol}`}
            </span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-text-secondary">Slippage Tolerance</span>
            <span className="text-text-primary">{slippage}%</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-text-secondary">Network</span>
            <span className="text-text-primary">{chainId === 1 ? 'Ethereum' : chainId === 8453 ? 'Base' : `Chain ${chainId}`}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Est. Network Fee</span>
            <span className="text-text-primary">{chainId === 8453 ? '~$0.01' : '~$5.00'}</span>
          </div>
        </div>
      </div>

      <div className="bg-surface rounded-xl shadow-card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Swaps</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-blue-600">UC</span>
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">USDC → DAI</p>
                <p className="text-xs text-text-secondary">2 hours ago</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-text-primary">500.00</p>
              <p className="text-xs text-success">+$0.25</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between py-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-green-600">DU</span>
              </div>
              <div>
                <p className="text-sm font-medium text-text-primary">DAI → USDT</p>
                <p className="text-xs text-text-secondary">1 day ago</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-text-primary">1,200.00</p>
              <p className="text-xs text-success">+$0.60</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}