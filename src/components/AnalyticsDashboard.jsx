import { AnalyticsCard } from './AnalyticsCard'
import { YieldDisplay } from './YieldDisplay'
import { TrendingUp, DollarSign, Percent, Activity } from 'lucide-react'

export function AnalyticsDashboard() {
  const portfolioData = {
    totalValue: 4521.25,
    totalYield: 156.43,
    yieldRate: 4.2,
    assets: [
      { symbol: 'USDC', balance: 1250.00, value: 1250.00, yield: 45.23, yieldRate: 4.2 },
      { symbol: 'DAI', balance: 890.50, value: 890.50, yield: 32.18, yieldRate: 3.8 },
      { symbol: 'sDAI', balance: 450.75, value: 450.75, yield: 56.89, yieldRate: 5.1 },
      { symbol: 'USDT', balance: 2100.25, value: 2100.25, yield: 22.13, yieldRate: 3.5 },
    ]
  }

  return (
    <div className="py-6 space-y-6">
      <div className="bg-surface rounded-xl shadow-card p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-6">Portfolio Overview</h2>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <AnalyticsCard
            title="Total Value"
            value={`$${portfolioData.totalValue.toLocaleString()}`}
            icon={<DollarSign className="w-5 h-5" />}
            variant="default"
          />
          <AnalyticsCard
            title="Total Yield"
            value={`$${portfolioData.totalYield.toLocaleString()}`}
            icon={<TrendingUp className="w-5 h-5" />}
            variant="default"
          />
          <AnalyticsCard
            title="Avg APY"
            value={`${portfolioData.yieldRate}%`}
            icon={<Percent className="w-5 h-5" />}
            variant="default"
          />
          <AnalyticsCard
            title="Active Positions"
            value="4"
            icon={<Activity className="w-5 h-5" />}
            variant="default"
          />
        </div>

        <YieldDisplay
          totalYield={portfolioData.totalYield}
          yieldRate={portfolioData.yieldRate}
          variant="large"
        />
      </div>

      <div className="bg-surface rounded-xl shadow-card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Asset Breakdown</h3>
        <div className="space-y-4">
          {portfolioData.assets.map((asset) => (
            <div key={asset.symbol} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-600">{asset.symbol.substring(0, 2)}</span>
                </div>
                <div>
                  <p className="font-medium text-text-primary">{asset.symbol}</p>
                  <p className="text-sm text-text-secondary">{asset.balance.toLocaleString()} tokens</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-text-primary">${asset.value.toLocaleString()}</p>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-success">+${asset.yield.toFixed(2)}</span>
                  <span className="text-sm text-text-secondary">({asset.yieldRate}% APY)</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface rounded-xl shadow-card p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Yield Sources</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Aave Lending</span>
            <span className="font-medium text-text-primary">$89.45</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Curve LP Rewards</span>
            <span className="font-medium text-text-primary">$42.18</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-text-secondary">Compound Interest</span>
            <span className="font-medium text-text-primary">$24.80</span>
          </div>
        </div>
      </div>
    </div>
  )
}