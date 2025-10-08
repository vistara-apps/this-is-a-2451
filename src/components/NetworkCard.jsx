import React from 'react'
import { TrendingUp, TrendingDown, Activity, Gas, DollarSign, Users } from 'lucide-react'

const NetworkCard = ({ network, variant = 'default' }) => {
  const { name, chainId, type, logo, metrics, isActive } = network
  const { tps, gasPrice, tvl, activeAddresses, transactionCount24h } = metrics

  const cardClasses = {
    default: 'bg-surface border border-border hover:bg-surfaceHover',
    featured: 'bg-surface border border-primary shadow-glow',
    compact: 'bg-surface border border-border p-4'
  }

  const formatNumber = (num) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`
    return num.toFixed(0)
  }

  return (
    <div className={`${cardClasses[variant]} rounded-lg p-6 transition-all duration-250 shadow-card hover:shadow-cardHover`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-primary font-bold text-lg">
              {logo || name.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-lg">{name}</h3>
            <p className="text-xs text-textMuted">{type} • Chain {chainId}</p>
          </div>
        </div>
        <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-accent animate-pulse-slow' : 'bg-error'}`} />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-textMuted" />
            <span className="text-xs text-textMuted">TPS</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-lg font-semibold">{tps.toFixed(1)}</span>
            <TrendingUp className="w-4 h-4 text-accent" />
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Gas className="w-4 h-4 text-textMuted" />
            <span className="text-xs text-textMuted">Gas Price</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-lg font-semibold">{gasPrice.toFixed(4)}</span>
            <span className="text-xs text-textMuted">ETH</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-textMuted" />
            <span className="text-xs text-textMuted">TVL</span>
          </div>
          <span className="text-lg font-semibold">${formatNumber(tvl)}</span>
        </div>

        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Users className="w-4 h-4 text-textMuted" />
            <span className="text-xs text-textMuted">Active Users</span>
          </div>
          <span className="text-lg font-semibold">{formatNumber(activeAddresses)}</span>
        </div>
      </div>

      {/* 24h Transaction Count */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-sm text-textMuted">24h Transactions</span>
          <span className="text-sm font-medium">{formatNumber(transactionCount24h)}</span>
        </div>
      </div>
    </div>
  )
}

export default NetworkCard