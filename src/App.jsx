import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import L2Recommender from './components/L2Recommender'
import SmartMoney from './components/SmartMoney'
import Protocols from './components/Protocols'
import Alerts from './components/Alerts'
import Pricing from './components/Pricing'
import { mockL2Data, mockWhaleData, mockProtocolData } from './data/mockData'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [l2Data, setL2Data] = useState(mockL2Data)
  const [whaleData, setWhaleData] = useState(mockWhaleData)
  const [protocolData, setProtocolData] = useState(mockProtocolData)
  const [user, setUser] = useState({ tier: 'free', email: null })

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setL2Data(prevData => 
        prevData.map(network => ({
          ...network,
          metrics: {
            ...network.metrics,
            tps: Math.max(0.1, network.metrics.tps + (Math.random() - 0.5) * 5),
            gasPrice: Math.max(0.001, network.metrics.gasPrice + (Math.random() - 0.5) * 0.01),
            activeAddresses: network.metrics.activeAddresses + Math.floor((Math.random() - 0.5) * 1000),
          }
        }))
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard l2Data={l2Data} />
      case 'recommender':
        return <L2Recommender l2Data={l2Data} />
      case 'smart-money':
        return <SmartMoney whaleData={whaleData} userTier={user.tier} />
      case 'protocols':
        return <Protocols protocolData={protocolData} l2Data={l2Data} />
      case 'alerts':
        return <Alerts l2Data={l2Data} userTier={user.tier} />
      case 'pricing':
        return <Pricing currentTier={user.tier} />
      default:
        return <Dashboard l2Data={l2Data} />
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} userTier={user.tier} />
        <main className="flex-1 ml-64">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="animate-slide-up"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

export default App