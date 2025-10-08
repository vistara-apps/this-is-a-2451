import React, { useState } from 'react'
import { Bell, Plus, Trash2, Crown } from 'lucide-react'

const Alerts = ({ l2Data, userTier }) => {
  const [alerts, setAlerts] = useState([
    { id: 1, networkId: 'arbitrum', threshold: 0.005, isActive: true, notificationMethod: 'email' },
    { id: 2, networkId: 'optimism', threshold: 0.003, isActive: true, notificationMethod: 'push' }
  ])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newAlert, setNewAlert] = useState({
    networkId: '',
    threshold: '',
    notificationMethod: 'email'
  })

  const maxAlerts = userTier === 'free' ? 2 : userTier === 'pro' ? 10 : 50

  const createAlert = () => {
    if (alerts.length >= maxAlerts) return
    
    const alert = {
      id: Date.now(),
      networkId: newAlert.networkId,
      threshold: parseFloat(newAlert.threshold),
      isActive: true,
      notificationMethod: newAlert.notificationMethod
    }
    
    setAlerts([...alerts, alert])
    setNewAlert({ networkId: '', threshold: '', notificationMethod: 'email' })
    setShowCreateForm(false)
  }

  const deleteAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id))
  }

  const toggleAlert = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
    ))
  }

  const getNetworkName = (networkId) => {
    const network = l2Data.find(l2 => l2.id === networkId)
    return network?.name || networkId
  }

  const getCurrentGasPrice = (networkId) => {
    const network = l2Data.find(l2 => l2.id === networkId)
    return network?.metrics?.gasPrice || 0
  }

  const isTriggered = (alert) => {
    return getCurrentGasPrice(alert.networkId) <= alert.threshold
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">
          Gas Price Alerts
        </h1>
        <p className="text-textMuted">
          Get notified when gas prices drop below your thresholds
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active Alerts */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">
              Active Alerts ({alerts.length}/{maxAlerts})
            </h3>
            <button
              onClick={() => setShowCreateForm(true)}
              disabled={alerts.length >= maxAlerts}
              className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primaryHover disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Alert</span>
            </button>
          </div>

          <div className="space-y-4">
            {alerts.map((alert) => (
              <div 
                key={alert.id}
                className={`p-6 rounded-lg border transition-all ${
                  isTriggered(alert) && alert.isActive
                    ? 'bg-accent/10 border-accent shadow-glow'
                    : 'bg-surface border-border'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      alert.isActive ? 'bg-accent animate-pulse-slow' : 'bg-textMuted'
                    }`} />
                    <div>
                      <h4 className="font-semibold">{getNetworkName(alert.networkId)}</h4>
                      <p className="text-sm text-textMuted">
                        Alert when gas ≤ {alert.threshold} ETH
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <div className="text-lg font-semibold">
                        {getCurrentGasPrice(alert.networkId).toFixed(4)} ETH
                      </div>
                      <div className={`text-sm ${
                        isTriggered(alert) ? 'text-accent font-medium' : 'text-textMuted'
                      }`}>
                        {isTriggered(alert) ? 'TRIGGERED' : 'Monitoring'}
                      </div>
                    </div>
                    <button
                      onClick={() => toggleAlert(alert.id)}
                      className={`p-2 rounded-md transition-colors ${
                        alert.isActive 
                          ? 'bg-accent hover:bg-accent/80 text-white' 
                          : 'bg-bg hover:bg-surfaceHover'
                      }`}
                    >
                      <Bell className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteAlert(alert.id)}
                      className="p-2 rounded-md bg-bg hover:bg-surfaceHover text-accentNegative transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {isTriggered(alert) && alert.isActive && (
                  <div className="mt-4 p-3 bg-accent/20 rounded-md">
                    <p className="text-sm text-accent font-medium">
                      🎯 Gas price dropped below threshold! Current: {getCurrentGasPrice(alert.networkId).toFixed(4)} ETH
                    </p>
                  </div>
                )}
              </div>
            ))}

            {alerts.length === 0 && (
              <div className="text-center py-12">
                <Bell className="w-16 h-16 text-textMuted mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No alerts configured</h3>
                <p className="text-textMuted">Create your first gas price alert to get started</p>
              </div>
            )}
          </div>
        </div>

        {/* Create Alert Form or Plan Limits */}
        <div className="space-y-6">
          {showCreateForm ? (
            <div className="bg-surface rounded-lg p-6 border border-border">
              <h4 className="font-semibold mb-4">Create New Alert</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-textMuted mb-2">Network</label>
                  <select
                    value={newAlert.networkId}
                    onChange={(e) => setNewAlert({...newAlert, networkId: e.target.value})}
                    className="w-full p-3 bg-bg border border-border rounded-md"
                  >
                    <option value="">Select network</option>
                    {l2Data.map(network => (
                      <option key={network.id} value={network.id}>
                        {network.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-textMuted mb-2">Threshold (ETH)</label>
                  <input
                    type="number"
                    step="0.0001"
                    value={newAlert.threshold}
                    onChange={(e) => setNewAlert({...newAlert, threshold: e.target.value})}
                    placeholder="0.005"
                    className="w-full p-3 bg-bg border border-border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-textMuted mb-2">Notification Method</label>
                  <select
                    value={newAlert.notificationMethod}
                    onChange={(e) => setNewAlert({...newAlert, notificationMethod: e.target.value})}
                    className="w-full p-3 bg-bg border border-border rounded-md"
                  >
                    <option value="email">Email</option>
                    <option value="push">Push Notification</option>
                    {userTier !== 'free' && <option value="webhook">Webhook</option>}
                  </select>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={createAlert}
                    disabled={!newAlert.networkId || !newAlert.threshold}
                    className="flex-1 px-4 py-2 bg-primary hover:bg-primaryHover disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-md transition-colors"
                  >
                    Create Alert
                  </button>
                  <button
                    onClick={() => setShowCreateForm(false)}
                    className="px-4 py-2 bg-bg hover:bg-surfaceHover rounded-md transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-surface rounded-lg p-6 border border-border">
              <h4 className="font-semibold mb-4">Plan Limits</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-textMuted">Active Alerts</span>
                  <span>{alerts.length}/{maxAlerts}</span>
                </div>
                <div className="w-full bg-bg rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${(alerts.length / maxAlerts) * 100}%` }}
                  />
                </div>
                {userTier === 'free' && (
                  <div className="mt-4 p-3 bg-warning/20 rounded-md">
                    <div className="flex items-center space-x-2">
                      <Crown className="w-4 h-4 text-warning" />
                      <span className="text-sm text-warning font-medium">
                        Upgrade for more alerts
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Current Gas Prices */}
          <div className="bg-surface rounded-lg p-6 border border-border">
            <h4 className="font-semibold mb-4">Current Gas Prices</h4>
            <div className="space-y-3">
              {l2Data.slice(0, 5).map(network => (
                <div key={network.id} className="flex justify-between items-center">
                  <span className="text-sm">{network.name}</span>
                  <span className="font-mono text-sm">
                    {network.metrics.gasPrice.toFixed(4)} ETH
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Alerts