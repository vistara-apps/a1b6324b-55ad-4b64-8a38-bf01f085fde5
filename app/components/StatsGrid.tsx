'use client'

import { TrendingUp, DollarSign, Users, Activity } from 'lucide-react'

export function StatsGrid() {
  const stats = [
    {
      label: 'Total AUM',
      value: '$12.4M',
      change: '+12.5%',
      icon: DollarSign,
      positive: true,
    },
    {
      label: 'Active Strategies',
      value: '48',
      change: '+8',
      icon: Activity,
      positive: true,
    },
    {
      label: 'Total Investors',
      value: '3,247',
      change: '+234',
      icon: Users,
      positive: true,
    },
    {
      label: 'Avg. ROI',
      value: '+24.3%',
      change: '+3.2%',
      icon: TrendingUp,
      positive: true,
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="card">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <stat.icon className="w-5 h-5 text-primary" />
            </div>
            <span
              className={`text-xs font-medium ${
                stat.positive ? 'text-success' : 'text-error'
              }`}
            >
              {stat.change}
            </span>
          </div>
          <div className="text-2xl font-bold text-fg mb-1">{stat.value}</div>
          <div className="text-sm text-fg/60">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
