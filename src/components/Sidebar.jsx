import React from 'react'
import { 
  BarChart3, 
  Zap, 
  Eye, 
  Globe, 
  Bell, 
  Crown,
  Home,
  TrendingUp
} from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab, userTier }) => {
  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'recommender', name: 'L2 Recommender', icon: Zap },
    { id: 'smart-money', name: 'Smart Money', icon: Eye, premium: true },
    { id: 'protocols', name: 'Protocols', icon: Globe },
    { id: 'alerts', name: 'Gas Alerts', icon: Bell },
    { id: 'pricing', name: 'Pricing', icon: Crown },
  ]

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-surface border-r border-border">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">L2Pulse</h1>
            <p className="text-xs text-textMuted">Real-time L2 analytics</p>
          </div>
        </div>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            const isPremium = item.premium && userTier === 'free'
            
            return (
              <button
                key={item.id}
                onClick={() => !isPremium && setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : isPremium
                    ? 'text-textMuted cursor-not-allowed opacity-50'
                    : 'text-textMuted hover:bg-surfaceHover hover:text-text'
                }`}
                disabled={isPremium}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
                {item.premium && userTier === 'free' && (
                  <Crown className="w-4 h-4 text-warning ml-auto" />
                )}
              </button>
            )
          })}
        </nav>

        <div className="mt-8 p-4 bg-bg rounded-lg border border-border">
          <div className="text-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-textMuted">Current Plan</span>
              <span className="text-accent font-medium capitalize">{userTier}</span>
            </div>
            {userTier === 'free' && (
              <button 
                onClick={() => setActiveTab('pricing')}
                className="w-full mt-2 px-3 py-1 bg-primary hover:bg-primaryHover text-white text-xs rounded-md transition-colors"
              >
                Upgrade to Pro
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar