export function SlippageSlider({ value, onChange }) {
  const presets = [0.1, 0.5, 1.0]

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-medium text-text-primary">Slippage Tolerance</label>
        <span className="text-sm text-text-secondary">{value}%</span>
      </div>
      
      <div className="flex items-center space-x-2 mb-3">
        {presets.map((preset) => (
          <button
            key={preset}
            onClick={() => onChange(preset)}
            className={`px-3 py-1 text-sm rounded-md transition-colors ${
              value === preset
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-text-secondary hover:bg-gray-300'
            }`}
          >
            {preset}%
          </button>
        ))}
        <div className="flex-1">
          <input
            type="range"
            min="0.1"
            max="5.0"
            step="0.1"
            value={value}
            onChange={(e) => onChange(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
      
      <p className="text-xs text-text-secondary">
        Lower slippage reduces price impact but may cause transaction failures
      </p>
    </div>
  )
}