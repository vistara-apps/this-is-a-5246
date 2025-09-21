import { X } from 'lucide-react'
import { useState } from 'react'
import { useChainId } from 'wagmi'
import { getTokensForChain } from '../config/tokens'
import { useTokenBalances } from '../hooks/useTokenBalances'
import { useTokenPrices } from '../hooks/useTokenPrices'

export function TokenSelector({ onSelect, onClose }) {
  const [searchTerm, setSearchTerm] = useState('')
  const chainId = useChainId()
  const { balances, loading: balancesLoading } = useTokenBalances(chainId)
  const { prices, loading: pricesLoading } = useTokenPrices(chainId)
  
  // Get available tokens for current chain
  const availableTokens = getTokensForChain(chainId)
  
  // Convert to array format and add balance/price data
  const tokens = Object.entries(availableTokens).map(([symbol, tokenConfig]) => {
    const balance = balances[symbol] || { balance: '0.000000' }
    const price = prices[symbol] || { usd: 0, change24h: 0 }
    
    return {
      symbol: tokenConfig.symbol,
      name: tokenConfig.name,
      balance: balance.balance,
      price: price.usd,
      change24h: price.change24h,
      address: tokenConfig.address
    }
  })
  
  // Filter tokens based on search term
  const filteredTokens = tokens.filter(token =>
    token.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    token.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end sm:items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-t-xl sm:rounded-xl w-full max-w-md max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-text-primary">Select Token</h3>
          <button
            onClick={onClose}
            className="p-1 text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tokens..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          />
        </div>

        <div className="overflow-y-auto max-h-96">
          {balancesLoading || pricesLoading ? (
            <div className="p-4 text-center text-text-secondary">
              Loading tokens...
            </div>
          ) : filteredTokens.length === 0 ? (
            <div className="p-4 text-center text-text-secondary">
              No tokens found
            </div>
          ) : (
            filteredTokens.map((token) => (
              <button
                key={token.symbol}
                onClick={() => onSelect(token)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-600">
                      {token.symbol.substring(0, 2)}
                    </span>
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-text-primary">{token.symbol}</p>
                    <p className="text-sm text-text-secondary">{token.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-text-primary">{token.balance}</p>
                  <div className="flex items-center space-x-1">
                    <p className="text-sm text-text-secondary">${token.price.toFixed(4)}</p>
                    <p className={`text-xs ${token.change24h >= 0 ? 'text-success' : 'text-red-500'}`}>
                      {token.change24h >= 0 ? '+' : ''}{token.change24h.toFixed(2)}%
                    </p>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}