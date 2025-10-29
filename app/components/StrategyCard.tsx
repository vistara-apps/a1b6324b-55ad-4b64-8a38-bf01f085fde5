'use client'

import { TrendingUp, Users, Shield } from 'lucide-react'

interface StrategyCardProps {
  id: string
  name: string
  creator: string
  aum: string
  roi: string
  risk: 'Low' | 'Medium' | 'High'
  followers: number
}

export function StrategyCard({
  name,
  creator,
  aum,
  roi,
  risk,
  followers,
}: StrategyCardProps) {
  const riskColor = {
    Low: 'text-success',
    Medium: 'text-accent',
    High: 'text-error',
  }[risk]

  const isPositive = roi.startsWith('+')

  return (
    <div className="card hover:shadow-xl transition-all duration-300 cursor-pointer group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-fg group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-sm text-fg/60">by {creator}</p>
        </div>
        <div className={`text-2xl font-bold ${isPositive ? 'text-success' : 'text-error'}`}>
          {roi}
        </div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-fg/60">AUM</span>
          <span className="font-semibold text-fg">{aum}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-fg/60">Risk Level</span>
          <span className={`font-semibold ${riskColor}`}>{risk}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-fg/60">Followers</span>
          <span className="font-semibold text-fg flex items-center gap-1">
            <Users className="w-3 h-3" />
            {followers.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="btn-primary flex-1 text-sm">
          <TrendingUp className="w-4 h-4 inline mr-1" />
          Invest
        </button>
        <button className="btn-secondary text-sm px-4">
          <Shield className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
