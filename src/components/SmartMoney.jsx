import React, { useState } from 'react'
import { Eye, TrendingUp, DollarSign, Clock, Crown } from 'lucide-react'

const SmartMoney = ({ whaleData, userTier }) => {
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [trackedWallets, setTrackedWallets] = useState(new Set())

  const toggleTracking = (walletId) => {
    if (userTier === 'free') return
    
    const newTracked = new Set(trackedWallets)
    if (newTracked.has(walletId)) {
      newTracked.delete(walletId)
    } else {
      newTracked.add(walletId)
    }
    setTrackedWallets(newTracked)
  }

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const formatValue = (value) => {
    if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`
    if (value >= 1e3) return `$${(value / 1e3).toFixed(1)}K`
    return `$${value.toFixed(0)}`
  }

  if (userTier === 'free') {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Smart Money Tracker
          </h1>
          <p className="text-textMuted">
            Follow whale wallets across all Layer-2 networks
          </p>
        </div>

        <div className="bg-surface rounded-lg p-8 border border-border text-center">
          <Crown className="w-16 h-16 text-warning mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Premium Feature</h3>
          <p className="text-textMuted mb-6">
            Track top whale wallets and get notifications when they make moves >$100k
          </p>
          <button className="px-6 py-3 bg-primary hover:bg-primaryHover text-white rounded-lg transition-colors">
            Upgrade to Pro
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Smart Money Tracker
        </h1>
        <p className="text-textMuted">
          Track {trackedWallets.size}/10 whale wallets across L2s
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Whale List */}
        <div className="lg:col-span-2">
          <div className="bg-surface rounded-lg border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold">Top Whale Wallets</h3>
            </div>
            <div className="divide-y divide-border">
              {whaleData.map((whale) => (
                <div 
                  key={whale.id}
                  className="p-4 hover:bg-surfaceHover transition-colors cursor-pointer"
                  onClick={() => setSelectedWallet(whale)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{whale.label}</div>
                        <div className="text-sm text-textMuted">
                          {formatAddress(whale.address)}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">
                        {formatValue(whale.totalValue)}
                      </div>
                      <div className="text-sm text-textMuted">
                        {whale.activities.length} activities
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleTracking(whale.id)
                      }}
                      className={`ml-4 p-2 rounded-md transition-colors ${
                        trackedWallets.has(whale.id)
                          ? 'bg-accent text-white'
                          : 'bg-bg hover:bg-surfaceHover'
                      }`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wallet Details */}
        <div className="space-y-6">
          {selectedWallet ? (
            <>
              <div className="bg-surface rounded-lg p-6 border border-border">
                <h4 className="font-semibold mb-4">Wallet Details</h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-textMuted text-sm">Label</span>
                    <div className="font-medium">{selectedWallet.label}</div>
                  </div>
                  <div>
                    <span className="text-textMuted text-sm">Address</span>
                    <div className="font-mono text-sm">
                      {formatAddress(selectedWallet.address)}
                    </div>
                  </div>
                  <div>
                    <span className="text-textMuted text-sm">Total Value</span>
                    <div className="font-semibold text-lg">
                      {formatValue(selectedWallet.totalValue)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-lg p-6 border border-border">
                <h4 className="font-semibold mb-4">Recent Activity</h4>
                <div className="space-y-3">
                  {selectedWallet.activities.slice(0, 5).map((activity, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <div className="text-sm font-medium capitalize">
                          {activity.type}
                        </div>
                        <div className="text-xs text-textMuted">
                          {activity.protocol}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">
                          {formatValue(activity.valueUSD)}
                        </div>
                        <div className="text-xs text-textMuted">
                          {new Date(activity.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-surface rounded-lg p-6 border border-border text-center">
              <Eye className="w-12 h-12 text-textMuted mx-auto mb-4" />
              <p className="text-textMuted">
                Select a whale wallet to view details
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SmartMoney