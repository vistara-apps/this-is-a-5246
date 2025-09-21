import { ConnectButton } from '@rainbow-me/rainbowkit'

export function Header() {
  return (
    <header className="py-6 border-b border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">StableSwap Hub</h1>
          <p className="text-sm text-text-secondary">Effortless, Smart Stablecoin Swaps</p>
        </div>
        
        <ConnectButton />
      </div>
    </header>
  )
}