import React from 'react'
import NetworkCard from './NetworkCard'
import MetricDisplay from './MetricDisplay'
import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react'

const Dashboard = ({ l2Data }) => {
  const totalTVL = l2Data.reduce((sum, network) => sum + network.metrics.tvl, 0)
  const totalTPS = l2Data.reduce((sum, network) => sum + network.metrics.tps, 0)
  const totalUsers = l2Data.reduce((sum, network) => sum + network.metrics.activeAddresses, 0)
  const avgGasPrice = l2Data.reduce((sum, network) => sum + network.metrics.gasPrice, 0) / l2Data.length

  const overviewMetrics = [
    {
      title: 'Total L2 TVL',
      value: `$${(totalTVL / 1e9).toFixed(2)}B`,
      change: '+12.4%',
      positive: true,
      icon: DollarSign
    },
    {
      title: 'Combined TPS',
      value: totalTPS.toFixed(1),
      change: '+8.2%',
      positive: true,
      icon: BarChart3
    },
    {
      title: 'Active Users (24h)',
      value: `${(totalUsers / 1000).toFixed(0)}K`,
      change: '+15.7%',
      positive: true,
      icon: Users
    },
    {
      title: 'Avg Gas Price',
      value: `${avgGasPrice.toFixed(4)} ETH`,
      change: '-23.1%',
      positive: true,
      icon: TrendingUp
    }
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          L2 Analytics Dashboard
        </h1>
        <p className="text-textMuted">
          Real-time metrics across all major Ethereum Layer-2 networks
        </p>
      </div>

      {/* Overview Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {overviewMetrics.map((metric) => (
          <MetricDisplay
            key={metric.title}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            positive={metric.positive}
            icon={metric.icon}
            variant="large"
          />
        ))}
      </div>

      {/* L2 Networks Grid */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Layer-2 Networks</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {l2Data.map((network) => (
            <NetworkCard 
              key={network.id} 
              network={network} 
              variant={network.featured ? 'featured' : 'default'}
            />
          ))}
        </div>
      </div>

      {/* Live Status Indicator */}
      <div className="flex items-center justify-center mt-8 space-x-2">
        <div className="w-2 h-2 bg-accent rounded-full animate-pulse-slow"></div>
        <span className="text-sm text-textMuted">
          Live data updates every 3 seconds
        </span>
      </div>
    </div>
  )
}

export default Dashboard