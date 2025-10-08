import React from 'react'
import { Check, Crown, Zap, Code } from 'lucide-react'

const Pricing = ({ currentTier }) => {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Basic L2 metrics and 7-day data',
      icon: Zap,
      features: [
        'Real-time L2 dashboard',
        'Basic gas price tracking',
        '7-day historical data',
        '2 gas price alerts',
        'L2 recommendation engine',
        'Community support'
      ],
      limitations: [
        'No whale tracking',
        'Limited data retention',
        'Basic notifications'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$19',
      period: '/month',
      description: 'Real-time alerts, whale tracking, 90-day data',
      icon: Crown,
      popular: true,
      features: [
        'Everything in Free',
        'Whale wallet tracking (10 wallets)',
        'Real-time push notifications',
        '90-day historical data',
        'Unlimited gas alerts',
        'Protocol analytics',
        'Export data to CSV',
        'Email & webhook alerts',
        'Priority support'
      ],
      savings: 'Save 30-60% on gas costs'
    },
    {
      id: 'api',
      name: 'API',
      price: '$49',
      period: '/month',
      description: '10k requests/day for gas optimization and L2 routing',
      icon: Code,
      features: [
        'Everything in Pro',
        '10,000 API requests/day',
        'Gas optimization endpoints',
        'L2 routing recommendations',
        'Real-time webhook notifications',
        'Historical data API',
        'Dedicated support',
        'Custom integrations',
        'SLA guarantee'
      ],
      technical: true
    }
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tight mb-4">
          Choose Your Plan
        </h1>
        <p className="text-textMuted text-lg max-w-2xl mx-auto">
          Get alpha on L2 activity, save on gas costs, and stay ahead of the market
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isCurrentPlan = currentTier === plan.id
          
          return (
            <div 
              key={plan.id}
              className={`relative rounded-lg border p-8 ${
                plan.popular 
                  ? 'border-primary shadow-glow bg-surface' 
                  : 'border-border bg-surface hover:border-textMuted'
              } transition-all`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-3xl font-bold">{plan.price}</span>
                  <span className="text-textMuted">{plan.period}</span>
                </div>
                <p className="text-sm text-textMuted">{plan.description}</p>
              </div>

              {plan.savings && (
                <div className="text-center mb-6">
                  <div className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium">
                    {plan.savings}
                  </div>
                </div>
              )}

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {plan.limitations && (
                <div className="space-y-2 mb-8 opacity-60">
                  {plan.limitations.map((limitation, index) => (
                    <div key={index} className="text-xs text-textMuted">
                      • {limitation}
                    </div>
                  ))}
                </div>
              )}

              <button
                disabled={isCurrentPlan}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors ${
                  isCurrentPlan
                    ? 'bg-bg text-textMuted cursor-not-allowed'
                    : plan.popular
                    ? 'bg-primary hover:bg-primaryHover text-white'
                    : 'bg-bg hover:bg-surfaceHover border border-border'
                }`}
              >
                {isCurrentPlan ? 'Current Plan' : `Get ${plan.name}`}
              </button>

              {plan.technical && (
                <div className="mt-4 p-3 bg-bg rounded-md">
                  <div className="text-xs text-textMuted">
                    Perfect for developers building multi-L2 applications
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* FAQ Section */}
      <div className="mt-16 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          <div className="bg-surface rounded-lg p-6 border border-border">
            <h4 className="font-semibold mb-2">How accurate are the gas price predictions?</h4>
            <p className="text-textMuted text-sm">
              Our algorithms analyze real-time network data and historical patterns to provide 
              highly accurate gas price forecasts with 85%+ accuracy for next-hour predictions.
            </p>
          </div>
          <div className="bg-surface rounded-lg p-6 border border-border">
            <h4 className="font-semibold mb-2">What L2 networks do you support?</h4>
            <p className="text-textMuted text-sm">
              We support all major Ethereum L2s including Arbitrum, Optimism, Base, zkSync, 
              Polygon zkEVM, Scroll, Linea, and Mantle with more networks added regularly.
            </p>
          </div>
          <div className="bg-surface rounded-lg p-6 border border-border">
            <h4 className="font-semibold mb-2">Can I cancel anytime?</h4>
            <p className="text-textMuted text-sm">
              Yes, you can cancel your subscription at any time. You'll continue to have access 
              to premium features until the end of your billing period.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing