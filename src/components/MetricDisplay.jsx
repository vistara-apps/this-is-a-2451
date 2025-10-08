import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const MetricDisplay = ({ 
  title, 
  value, 
  change, 
  positive = true, 
  icon: Icon,
  variant = 'inline' 
}) => {
  const variants = {
    large: 'p-6 bg-surface rounded-lg border border-border shadow-card',
    inline: 'flex items-center space-x-3',
    gauge: 'relative'
  }

  if (variant === 'large') {
    return (
      <div className={variants.large}>
        <div className="flex items-center justify-between mb-2">
          <Icon className="w-5 h-5 text-textMuted" />
          {change && (
            <div className={`flex items-center space-x-1 text-sm ${
              positive ? 'text-accent' : 'text-accentNegative'
            }`}>
              {positive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span>{change}</span>
            </div>
          )}
        </div>
        <div className="space-y-1">
          <h3 className="text-2xl font-semibold">{value}</h3>
          <p className="text-sm text-textMuted">{title}</p>
        </div>
      </div>
    )
  }

  if (variant === 'inline') {
    return (
      <div className={variants.inline}>
        <Icon className="w-5 h-5 text-textMuted" />
        <div>
          <span className="font-medium">{value}</span>
          {change && (
            <span className={`ml-2 text-sm ${
              positive ? 'text-accent' : 'text-accentNegative'
            }`}>
              {change}
            </span>
          )}
        </div>
      </div>
    )
  }

  return null
}

export default MetricDisplay