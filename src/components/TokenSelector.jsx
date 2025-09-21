import { X } from 'lucide-react'

const tokens = [
  { symbol: 'USDC', name: 'USD Coin', balance: '1,250.00', yield: '4.2%' },
  { symbol: 'DAI', name: 'Dai Stablecoin', balance: '890.50', yield: '3.8%' },
  { symbol: 'USDT', name: 'Tether USD', balance: '2,100.25', yield: '3.5%' },
  { symbol: 'sDAI', name: 'Savings Dai', balance: '450.75', yield: '5.1%' },
  { symbol: 'FRAX', name: 'Frax', balance: '320.00', yield: '4.5%' },
]

export function TokenSelector({ onSelect, onClose }) {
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
            placeholder="Search tokens..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
          />
        </div>

        <div className="overflow-y-auto max-h-96">
          {tokens.map((token) => (
            <button
              key={token.symbol}
              onClick={() => onSelect(token)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium text-blue-600">{token.symbol.substring(0, 2)}</span>
                </div>
                <div className="text-left">
                  <p className="font-medium text-text-primary">{token.symbol}</p>
                  <p className="text-sm text-text-secondary">{token.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-text-primary">{token.balance}</p>
                <p className="text-sm text-success">{token.yield} APY</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}