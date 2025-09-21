export function AnalyticsCard({ title, value, icon, variant = 'default' }) {
  const baseClasses = "bg-gray-50 rounded-lg p-4"
  const compactClasses = "bg-gray-50 rounded-lg p-3"
  
  const classes = variant === 'compact' ? compactClasses : baseClasses

  return (
    <div className={classes}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-text-secondary">{title}</span>
        <div className="text-text-secondary">{icon}</div>
      </div>
      <p className={`font-semibold text-text-primary ${variant === 'compact' ? 'text-lg' : 'text-xl'}`}>
        {value}
      </p>
    </div>
  )
}