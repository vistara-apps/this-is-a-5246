import { useState } from 'react'
import { Header } from './components/Header'
import { SwapInterface } from './components/SwapInterface'
import { AnalyticsDashboard } from './components/AnalyticsDashboard'
import { Navigation } from './components/Navigation'

function App() {
  const [activeTab, setActiveTab] = useState('swap')

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Header />
        
        <main className="pb-20">
          {activeTab === 'swap' && <SwapInterface />}
          {activeTab === 'analytics' && <AnalyticsDashboard />}
        </main>

        <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  )
}

export default App