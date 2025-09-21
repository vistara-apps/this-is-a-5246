import { BarChart3, ArrowLeftRight } from 'lucide-react'

export function Navigation({ activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-around py-2">
          <button
            onClick={() => onTabChange('swap')}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
              activeTab === 'swap' 
                ? 'text-primary bg-primary/10' 
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <ArrowLeftRight className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Swap</span>
          </button>
          
          <button
            onClick={() => onTabChange('analytics')}
            className={`flex flex-col items-center py-2 px-4 rounded-lg transition-colors ${
              activeTab === 'analytics' 
                ? 'text-primary bg-primary/10' 
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <BarChart3 className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">Analytics</span>
          </button>
        </div>
      </div>
    </nav>
  )
}