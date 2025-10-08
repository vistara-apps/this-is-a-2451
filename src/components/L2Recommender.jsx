import React, { useState, useMemo } from 'react'
import { Zap, DollarSign, Shield, Clock, ArrowRight } from 'lucide-react'

const L2Recommender = ({ l2Data }) => {
  const [transactionType, setTransactionType] = useState('swap')
  const [transactionValue, setTransactionValue] = useState(1000)
  const [weights, setWeights] = useState({
    cost: 70,
    speed: 20,
    security: 10
  })

  const transactionTypes = [
    { id: 'swap', name: 'DeFi Swap', gasMultiplier: 1.0 },
    { id: 'mint', name: 'NFT Mint', gasMultiplier: 1.5 },
    { id: 'bridge', name: 'Bridge Assets', gasMultiplier: 2.0 },
    { id: 'stake', name: 'Stake Tokens', gasMultiplier: 1.2 }
  ]

  const securityScores = {
    'arbitrum': 85,
    'optimism': 90,
    'base': 80,
    'zksync': 95,
    'polygon-zkevm': 85,
    'scroll': 75,
    'linea': 70,
    'mantle': 65
  }

  const recommendations = useMemo(() => {
    const selectedTx = transactionTypes.find(tx => tx.id === transactionType)
    
    return l2Data.map(network => {
      const estimatedCost = network.metrics.gasPrice * selectedTx.gasMultiplier * 150000 // avg gas limit
      const costUSD = estimatedCost * 2000 // assume ETH price
      
      // Scoring (0-100)
      const costScore = Math.max(0, 100 - (costUSD * 10)) // lower cost = higher score
      const speedScore = Math.min(100, network.metrics.tps * 10) // higher TPS = higher score
      const securityScore = securityScores[network.id] || 50
      
      const totalScore = (
        (costScore * weights.cost / 100) +
        (speedScore * weights.speed / 100) +
        (securityScore * weights.security / 100)
      )

      return {
        ...network,
        scores: { cost: costScore, speed: speedScore, security: securityScore },
        totalScore,
        estimatedCost: costUSD,
        estimatedTime: Math.max(1, 60 / network.metrics.tps) // seconds
      }
    }).sort((a, b) => b.totalScore - a.totalScore)
  }, [l2Data, transactionType, weights, transactionTypes])

  const updateWeight = (key, value) => {
    const remaining = 100 - value
    const otherKeys = Object.keys(weights).filter(k => k !== key)
    const otherSum = otherKeys.reduce((sum, k) => sum + weights[k], 0)
    
    const newWeights = { [key]: value }
    otherKeys.forEach(k => {
      newWeights[k] = otherSum > 0 ? Math.round((weights[k] / otherSum) * remaining) : 0
    })
    
    setWeights(newWeights)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          L2 Recommendation Engine
        </h1>
        <p className="text-textMuted">
          Find the optimal Layer-2 for your specific transaction needs
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Configuration Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface rounded-lg p-6 border border-border">
            <h3 className="font-semibold mb-4">Transaction Type</h3>
            <div className="space-y-2">
              {transactionTypes.map(tx => (
                <button
                  key={tx.id}
                  onClick={() => setTransactionType(tx.id)}
                  className={`w-full text-left p-3 rounded-md transition-colors ${
                    transactionType === tx.id 
                      ? 'bg-primary text-white' 
                      : 'bg-bg hover:bg-surfaceHover'
                  }`}
                >
                  {tx.name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-surface rounded-lg p-6 border border-border">
            <h3 className="font-semibold mb-4">Transaction Value</h3>
            <input
              type="number"
              value={transactionValue}
              onChange={(e) => setTransactionValue(Number(e.target.value))}
              className="w-full p-3 bg-bg border border-border rounded-md text-text"
              placeholder="Enter USD value"
            />
          </div>

          <div className="bg-surface rounded-lg p-6 border border-border">
            <h3 className="font-semibold mb-4">Priority Weights</h3>
            <div className="space-y-4">
              {Object.entries(weights).map(([key, value]) => (
                <div key={key}>
                  <div className="flex justify-between mb-2">
                    <span className="capitalize text-sm">{key}</span>
                    <span className="text-sm text-textMuted">{value}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={(e) => updateWeight(key, Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="lg:col-span-2">
          <h3 className="font-semibold mb-4">Recommendations</h3>
          <div className="space-y-4">
            {recommendations.slice(0, 5).map((network, index) => (
              <div 
                key={network.id}
                className={`p-6 rounded-lg border transition-all ${
                  index === 0 
                    ? 'bg-surface border-accent shadow-glow' 
                    : 'bg-surface border-border hover:border-textMuted'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-primary font-bold">
                        {network.logo || network.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{network.name}</h4>
                      <p className="text-sm text-textMuted">
                        Score: {network.totalScore.toFixed(1)}/100
                      </p>
                    </div>
                    {index === 0 && (
                      <div className="bg-accent text-white px-2 py-1 rounded text-xs font-medium">
                        RECOMMENDED
                      </div>
                    )}
                  </div>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primaryHover text-white rounded-md transition-colors">
                    <span>Use {network.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <DollarSign className="w-5 h-5 text-textMuted mx-auto mb-1" />
                    <div className="text-lg font-semibold">
                      ${network.estimatedCost.toFixed(3)}
                    </div>
                    <div className="text-xs text-textMuted">Estimated Cost</div>
                  </div>
                  <div className="text-center">
                    <Clock className="w-5 h-5 text-textMuted mx-auto mb-1" />
                    <div className="text-lg font-semibold">
                      {network.estimatedTime.toFixed(0)}s
                    </div>
                    <div className="text-xs text-textMuted">Est. Confirmation</div>
                  </div>
                  <div className="text-center">
                    <Shield className="w-5 h-5 text-textMuted mx-auto mb-1" />
                    <div className="text-lg font-semibold">
                      {network.scores.security.toFixed(0)}
                    </div>
                    <div className="text-xs text-textMuted">Security Score</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default L2Recommender