'use client'

export function PerformanceChart() {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-fg">Portfolio Performance</h3>
          <p className="text-sm text-fg/60">Last 30 days</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-success">+24.5%</div>
          <div className="text-sm text-fg/60">$100,368</div>
        </div>
      </div>

      {/* Chart Placeholder */}
      <div className="relative h-64 bg-bg/50 rounded-lg overflow-hidden">
        {/* Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between py-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="border-t border-white/5" />
          ))}
        </div>

        {/* Chart area */}
        <svg className="w-full h-full" viewBox="0 0 800 256" preserveAspectRatio="none">
          {/* Area gradient */}
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0052ff" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0052ff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Chart path */}
          <path
            d="M 0 200 Q 100 180 200 160 T 400 120 T 600 80 T 800 60 L 800 256 L 0 256 Z"
            fill="url(#chartGradient)"
          />
          <path
            d="M 0 200 Q 100 180 200 160 T 400 120 T 600 80 T 800 60"
            fill="none"
            stroke="#0052ff"
            strokeWidth="2"
          />
        </svg>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 flex gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-fg/60">Performance</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-fg/60">Benchmark</span>
          </div>
        </div>
      </div>

      {/* Time range selector */}
      <div className="flex gap-2 mt-4">
        {['1D', '1W', '1M', '3M', '1Y', 'ALL'].map((range) => (
          <button
            key={range}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              range === '1M'
                ? 'bg-primary text-white'
                : 'text-fg/60 hover:text-fg hover:bg-surface'
            }`}
          >
            {range}
          </button>
        ))}
      </div>
    </div>
  )
}
