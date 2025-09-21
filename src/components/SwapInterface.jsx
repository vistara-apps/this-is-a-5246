import { useState } from 'react'
import { TokenSelector } from './TokenSelector'
import { SlippageSlider } from './SlippageSlider'
import { SwapForm } from './SwapForm'
import { Settings, RotateCcw } from 'lucide-react'

export function SwapInterface() {
  const [fromToken, setFromToken] = useState({ symbol: 'USDC', name: 'USD Coin', balance: '1,250.00' })
  const [toToken, setToToken] = useState({ symbol: 'DAI', name: 'Dai Stablecoin', balance: '890.50' })
  const [fromAmount, setFromAmount] = useState('')
  const [toAmount, setToAmount] = useState('')
  const [slippage, setSlippage] = useState(0.5)
  const [showSettings, setShowSettings] = useState(false)

  const handleSwapTokens = () => {
    setFromToken(toToken)
    setToToken(fromToken)
    setFromAmount(toAmount)
    setToAmount(fromAmount)
  }

  const handleFromAmountChange = (value) => {
    setFromAmount(value)
    // Simulate exchange rate calculation
    if (value) {
      const rate = 0.9995 // Mock exchange rate
      setToAmount((parseFloat(value) * rate).toFixed(6))
    } else {
      setToAmount('')
    }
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
        />

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-text-secondary">Exchange Rate</span>
            <span className="text-text-primary">1 {fromToken.symbol} = 0.9995 {toToken.symbol}</span>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-text-secondary">Slippage Tolerance</span>
            <span className="text-text-primary">{slippage}%</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Network Fee</span>
            <span className="text-text-primary">~$2.50</span>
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