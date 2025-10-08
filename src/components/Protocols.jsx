import React, { useState } from 'react'
import { Globe, TrendingUp, DollarSign, Users, BarChart } from 'lucide-react'

const Protocols = ({ protocolData, l2Data }) => {
  const [selectedProtocol, setSelectedProtocol] = useState(protocolData[0])
  const [sortBy, setSortBy] = useState('tvl')

  const getProtocolDeployments = (protocol) => {
    return protocol.deployments.map(deployment => {
      const network = l2Data.find(l2 => l2.id === deployment.networkId)
      return {
        ...deployment,
        network
      }
    }).sort((a, b) => {
      if (sortBy === 'tvl') return b.tvl - a.tvl
      if (sortBy === 'volume') return b.volume24h - a.volume24h
      if (sortBy === 'users') return b.userCount - a.userCount
      return 0
    })
  }

  const formatValue = (value) => {
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`
    if (value >= 1e6) return `$${(value / 1e6).toFixed(1)}M`
    if (value >= 1e3) return `$${(value / 1e3).toFixed(1)}K`
    return `$${value.toFixed(0)}`
  }

  const formatNumber = (num) => {
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`
    return num.toFixed(0)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Protocol Analytics
        </h1>
        <p className="text-textMuted">
          Compare protocol performance across Layer-2 networks
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Protocol List */}
        <div className="lg:col-span-1">
          <div className="bg-surface rounded-lg border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold">Protocols</h3>
            </div>
            <div className="divide-y divide-border">
              {protocolData.map((protocol) => (
                <button
                  key={protocol.id}
                  onClick={() => setSelectedProtocol(protocol)}
                  className={`w-full p-4 text-left hover:bg-surfaceHover transition-colors ${
                    selectedProtocol.id === protocol.id ? 'bg-primary/10 border-r-2 border-primary' : ''
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Globe className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{protocol.name}</div>
                      <div className="text-xs text-textMuted capitalize">
                        {protocol.category}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Protocol Details */}
        <div className="lg:col-span-3">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold">{selectedProtocol.name}</h2>
              <div className="flex space-x-2">
                <button
                  onClick={() => setSortBy('tvl')}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    sortBy === 'tvl' ? 'bg-primary text-white' : 'bg-bg hover:bg-surfaceHover'
                  }`}
                >
                  TVL
                </button>
                <button
                  onClick={() => setSortBy('volume')}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    sortBy === 'volume' ? 'bg-primary text-white' : 'bg-bg hover:bg-surfaceHover'
                  }`}
                >
                  Volume
                </button>
                <button
                  onClick={() => setSortBy('users')}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    sortBy === 'users' ? 'bg-primary text-white' : 'bg-bg hover:bg-surfaceHover'
                  }`}
                >
                  Users
                </button>
              </div>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-surface rounded-lg p-4 border border-border">
                <DollarSign className="w-5 h-5 text-textMuted mb-2" />
                <div className="text-2xl font-semibold">
                  {formatValue(selectedProtocol.deployments.reduce((sum, d) => sum + d.tvl, 0))}
                </div>
                <div className="text-sm text-textMuted">Total TVL</div>
              </div>
              <div className="bg-surface rounded-lg p-4 border border-border">
                <BarChart className="w-5 h-5 text-textMuted mb-2" />
                <div className="text-2xl font-semibold">
                  {formatValue(selectedProtocol.deployments.reduce((sum, d) => sum + d.volume24h, 0))}
                </div>
                <div className="text-sm text-textMuted">24h Volume</div>
              </div>
              <div className="bg-surface rounded-lg p-4 border border-border">
                <Users className="w-5 h-5 text-textMuted mb-2" />
                <div className="text-2xl font-semibold">
                  {formatNumber(selectedProtocol.deployments.reduce((sum, d) => sum + d.userCount, 0))}
                </div>
                <div className="text-sm text-textMuted">Total Users</div>
              </div>
            </div>
          </div>

          {/* Deployments Table */}
          <div className="bg-surface rounded-lg border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-semibold">Network Deployments</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-bg">
                  <tr>
                    <th className="text-left p-4 text-sm font-medium text-textMuted">Network</th>
                    <th className="text-left p-4 text-sm font-medium text-textMuted">TVL</th>
                    <th className="text-left p-4 text-sm font-medium text-textMuted">24h Volume</th>
                    <th className="text-left p-4 text-sm font-medium text-textMuted">Users</th>
                    <th className="text-left p-4 text-sm font-medium text-textMuted">APY</th>
                    <th className="text-left p-4 text-sm font-medium text-textMuted">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {getProtocolDeployments(selectedProtocol).map((deployment) => (
                    <tr key={deployment.id} className="hover:bg-surfaceHover">
                      <td className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                            <span className="text-primary font-bold text-sm">
                              {deployment.network?.name?.charAt(0) || 'L'}
                            </span>
                          </div>
                          <span className="font-medium">{deployment.network?.name || 'Unknown'}</span>
                        </div>
                      </td>
                      <td className="p-4 font-semibold">{formatValue(deployment.tvl)}</td>
                      <td className="p-4">{formatValue(deployment.volume24h)}</td>
                      <td className="p-4">{formatNumber(deployment.userCount)}</td>
                      <td className="p-4">
                        <span className="text-accent font-medium">
                          {deployment.apy.toFixed(2)}%
                        </span>
                      </td>
                      <td className="p-4">
                        <button className="px-3 py-1 bg-primary hover:bg-primaryHover text-white text-sm rounded transition-colors">
                          Open App
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Protocols