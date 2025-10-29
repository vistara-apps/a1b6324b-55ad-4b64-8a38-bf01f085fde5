'use client'

import { useEffect, useState } from 'react'
import { TrendingUp, Users, Zap, Shield } from 'lucide-react'
import { ConnectWallet } from './components/ConnectWallet'
import { StrategyCard } from './components/StrategyCard'
import { PerformanceChart } from './components/PerformanceChart'
import { StatsGrid } from './components/StatsGrid'

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-fg">Loading...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-white/10 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-fg">Bot Strategy HQ</h1>
              <p className="text-xs text-fg/60">Onchain Investment Strategies</p>
            </div>
          </div>
          <ConnectWallet />
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-fg mb-4">
            Share, Invest & Co-Create
          </h2>
          <p className="text-lg text-fg/70 max-w-2xl mx-auto">
            Transparent investment bot strategies powered by gasless transactions
            and real-time social engagement on Base
          </p>
        </div>

        {/* Stats Grid */}
        <StatsGrid />

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="card">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-fg mb-2">Gasless Transactions</h3>
            <p className="text-sm text-fg/60">
              Invest in strategies without paying gas fees. All transactions sponsored.
            </p>
          </div>

          <div className="card">
            <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-success" />
            </div>
            <h3 className="text-lg font-semibold text-fg mb-2">Transparent Performance</h3>
            <p className="text-sm text-fg/60">
              Real-time performance tracking with verifiable onchain data.
            </p>
          </div>

          <div className="card">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-semibold text-fg mb-2">Community Driven</h3>
            <p className="text-sm text-fg/60">
              Vote on strategy changes and co-create winning investment approaches.
            </p>
          </div>
        </div>
      </section>

      {/* Performance Chart Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-fg mb-6">Top Performing Strategies</h2>
        <PerformanceChart />
      </section>

      {/* Strategies Grid */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-fg">Featured Strategies</h2>
          <button className="btn-secondary text-sm">View All</button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StrategyCard
            id="1"
            name="Blue Chip DeFi"
            creator="vitalik.eth"
            aum="$2.4M"
            roi="+24.5%"
            risk="Low"
            followers={1234}
          />
          <StrategyCard
            id="2"
            name="Yield Optimizer Pro"
            creator="hayden.base"
            aum="$1.8M"
            roi="+31.2%"
            risk="Medium"
            followers={892}
          />
          <StrategyCard
            id="3"
            name="Smart Rebalancer"
            creator="jesse.eth"
            aum="$3.1M"
            roi="+18.7%"
            risk="Low"
            followers={2156}
          />
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="card text-center">
          <h2 className="text-3xl font-bold text-fg mb-4">
            Ready to Start Investing?
          </h2>
          <p className="text-fg/70 mb-8 max-w-2xl mx-auto">
            Connect your wallet and start following top-performing strategies.
            No gas fees, no friction.
          </p>
          <ConnectWallet />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-sm text-fg/60">
                Built on Base • Powered by OnchainKit
              </span>
            </div>
            <div className="flex gap-6 text-sm text-fg/60">
              <a href="#" className="hover:text-primary transition-colors">Docs</a>
              <a href="#" className="hover:text-primary transition-colors">Discord</a>
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
