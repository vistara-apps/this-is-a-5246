import { TrendingUp } from 'lucide-react'

export function YieldDisplay({ totalYield, yieldRate, variant = 'small' }) {
  const isLarge = variant === 'large'
  
  return (
    <div className={`flex items-center justify-between p-4 bg-gradient-to-r from-success/10 to-accent/10 rounded-lg ${isLarge ? 'mb-4' : ''}`}>
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-success/20 rounded-full flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-success" />
        </div>
        <div>
          <p className="text-sm text-text-secondary">Total Yield Earned</p>
          <p className={`font-bold text-success ${isLarge ? 'text-2xl' : 'text-lg'}`}>
            ${totalYield.toFixed(2)}
          </p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm text-text-secondary">Average APY</p>
        <p className={`font-bold text-success ${isLarge ? 'text-xl' : 'text-lg'}`}>
          {yieldRate}%
        </p>
      </div>
    </div>
  )
}