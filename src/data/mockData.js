// Mock data for L2 networks
export const mockL2Data = [
  {
    id: 'arbitrum',
    name: 'Arbitrum One',
    chainId: 42161,
    type: 'Optimistic Rollup',
    logo: null,
    isActive: true,
    featured: true,
    metrics: {
      tps: 15.2,
      gasPrice: 0.005,
      tvl: 2800000000,
      activeAddresses: 125000,
      bridgeVolume24h: 45000000,
      transactionCount24h: 1250000
    }
  },
  {
    id: 'optimism',
    name: 'Optimism',
    chainId: 10,
    type: 'Optimistic Rollup',
    logo: null,
    isActive: true,
    featured: false,
    metrics: {
      tps: 12.8,
      gasPrice: 0.003,
      tvl: 1200000000,
      activeAddresses: 89000,
      bridgeVolume24h: 32000000,
      transactionCount24h: 890000
    }
  },
  {
    id: 'base',
    name: 'Base',
    chainId: 8453,
    type: 'Optimistic Rollup',
    logo: null,
    isActive: true,
    featured: false,
    metrics: {
      tps: 18.5,
      gasPrice: 0.002,
      tvl: 650000000,
      activeAddresses: 156000,
      bridgeVolume24h: 28000000,
      transactionCount24h: 1100000
    }
  },
  {
    id: 'zksync',
    name: 'zkSync Era',
    chainId: 324,
    type: 'ZK Rollup',
    logo: null,
    isActive: true,
    featured: false,
    metrics: {
      tps: 22.1,
      gasPrice: 0.008,
      tvl: 450000000,
      activeAddresses: 67000,
      bridgeVolume24h: 15000000,
      transactionCount24h: 580000
    }
  },
  {
    id: 'polygon-zkevm',
    name: 'Polygon zkEVM',
    chainId: 1101,
    type: 'ZK Rollup',
    logo: null,
    isActive: true,
    featured: false,
    metrics: {
      tps: 8.3,
      gasPrice: 0.001,
      tvl: 120000000,
      activeAddresses: 34000,
      bridgeVolume24h: 8000000,
      transactionCount24h: 290000
    }
  },
  {
    id: 'scroll',
    name: 'Scroll',
    chainId: 534352,
    type: 'ZK Rollup',
    logo: null,
    isActive: true,
    featured: false,
    metrics: {
      tps: 5.7,
      gasPrice: 0.006,
      tvl: 85000000,
      activeAddresses: 28000,
      bridgeVolume24h: 5000000,
      transactionCount24h: 180000
    }
  }
]

// Mock data for whale wallets
export const mockWhaleData = [
  {
    id: 1,
    address: '0x1234567890abcdef1234567890abcdef12345678',
    label: 'Arbitrum Whale #1',
    totalValue: 45000000,
    isTracked: false,
    lastActivityTimestamp: Date.now() - 3600000,
    activities: [
      {
        id: 1,
        networkId: 'arbitrum',
        txHash: '0xabc...',
        type: 'bridge',
        valueUSD: 2500000,
        timestamp: Date.now() - 3600000,
        protocol: 'Arbitrum Bridge'
      },
      {
        id: 2,
        networkId: 'arbitrum',
        txHash: '0xdef...',
        type: 'swap',
        valueUSD: 850000,
        timestamp: Date.now() - 7200000,
        protocol: 'Uniswap V3'
      }
    ]
  },
  {
    id: 2,
    address: '0xabcdef1234567890abcdef1234567890abcdef12',
    label: 'Multi-L2 Trader',
    totalValue: 32000000,
    isTracked: false,
    lastActivityTimestamp: Date.now() - 1800000,
    activities: [
      {
        id: 3,
        networkId: 'optimism',
        txHash: '0x123...',
        type: 'stake',
        valueUSD: 1200000,
        timestamp: Date.now() - 1800000,
        protocol: 'Aave'
      }
    ]
  },
  {
    id: 3,
    address: '0x9876543210fedcba9876543210fedcba98765432',
    label: 'DeFi Yield Farmer',
    totalValue: 18500000,
    isTracked: false,
    lastActivityTimestamp: Date.now() - 5400000,
    activities: [
      {
        id: 4,
        networkId: 'base',
        txHash: '0x456...',
        type: 'unstake',
        valueUSD: 750000,
        timestamp: Date.now() - 5400000,
        protocol: 'Compound'
      }
    ]
  },
  {
    id: 4,
    address: '0xfedcba9876543210fedcba9876543210fedcba98',
    label: 'zkSync Pioneer',
    totalValue: 12300000,
    isTracked: false,
    lastActivityTimestamp: Date.now() - 10800000,
    activities: [
      {
        id: 5,
        networkId: 'zksync',
        txHash: '0x789...',
        type: 'bridge',
        valueUSD: 950000,
        timestamp: Date.now() - 10800000,
        protocol: 'zkSync Bridge'
      }
    ]
  },
  {
    id: 5,
    address: '0x5432109876543210987654321098765432109876',
    label: 'NFT Collector',
    totalValue: 8900000,
    isTracked: false,
    lastActivityTimestamp: Date.now() - 14400000,
    activities: [
      {
        id: 6,
        networkId: 'arbitrum',
        txHash: '0xabc...',
        type: 'swap',
        valueUSD: 425000,
        timestamp: Date.now() - 14400000,
        protocol: 'OpenSea'
      }
    ]
  }
]

// Mock data for protocols
export const mockProtocolData = [
  {
    id: 'uniswap',
    name: 'Uniswap',
    category: 'dex',
    logo: null,
    website: 'https://uniswap.org',
    deployments: [
      {
        id: 1,
        protocolId: 'uniswap',
        networkId: 'arbitrum',
        contractAddress: '0x...',
        tvl: 450000000,
        volume24h: 125000000,
        userCount: 25000,
        apy: 12.5
      },
      {
        id: 2,
        protocolId: 'uniswap',
        networkId: 'optimism',
        contractAddress: '0x...',
        tvl: 280000000,
        volume24h: 78000000,
        userCount: 18500,
        apy: 10.8
      },
      {
        id: 3,
        protocolId: 'uniswap',
        networkId: 'base',
        contractAddress: '0x...',
        tvl: 185000000,
        volume24h: 52000000,
        userCount: 22000,
        apy: 15.2
      },
      {
        id: 4,
        protocolId: 'uniswap',
        networkId: 'polygon-zkevm',
        contractAddress: '0x...',
        tvl: 45000000,
        volume24h: 12000000,
        userCount: 5500,
        apy: 18.7
      }
    ]
  },
  {
    id: 'aave',
    name: 'Aave',
    category: 'lending',
    logo: null,
    website: 'https://aave.com',
    deployments: [
      {
        id: 5,
        protocolId: 'aave',
        networkId: 'arbitrum',
        contractAddress: '0x...',
        tvl: 320000000,
        volume24h: 45000000,
        userCount: 15000,
        apy: 8.5
      },
      {
        id: 6,
        protocolId: 'aave',
        networkId: 'optimism',
        contractAddress: '0x...',
        tvl: 180000000,
        volume24h: 28000000,
        userCount: 12000,
        apy: 7.8
      },
      {
        id: 7,
        protocolId: 'aave',
        networkId: 'base',
        contractAddress: '0x...',
        tvl: 95000000,
        volume24h: 18000000,
        userCount: 8500,
        apy: 9.2
      }
    ]
  },
  {
    id: 'gmx',
    name: 'GMX',
    category: 'derivatives',
    logo: null,
    website: 'https://gmx.io',
    deployments: [
      {
        id: 8,
        protocolId: 'gmx',
        networkId: 'arbitrum',
        contractAddress: '0x...',
        tvl: 250000000,
        volume24h: 85000000,
        userCount: 8500,
        apy: 22.5
      }
    ]
  },
  {
    id: 'curve',
    name: 'Curve Finance',
    category: 'dex',
    logo: null,
    website: 'https://curve.fi',
    deployments: [
      {
        id: 9,
        protocolId: 'curve',
        networkId: 'arbitrum',
        contractAddress: '0x...',
        tvl: 195000000,
        volume24h: 32000000,
        userCount: 12000,
        apy: 14.8
      },
      {
        id: 10,
        protocolId: 'curve',
        networkId: 'optimism',
        contractAddress: '0x...',
        tvl: 85000000,
        volume24h: 18000000,
        userCount: 7500,
        apy: 11.2
      }
    ]
  },
  {
    id: 'compound',
    name: 'Compound',
    category: 'lending',
    logo: null,
    website: 'https://compound.finance',
    deployments: [
      {
        id: 11,
        protocolId: 'compound',
        networkId: 'base',
        contractAddress: '0x...',
        tvl: 125000000,
        volume24h: 22000000,
        userCount: 9500,
        apy: 6.8
      }
    ]
  }
]