import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function HealthScore({ score, metrics }) {
  const getScoreColor = (value) => {
    if (value >= 90) return 'text-success'
    if (value >= 70) return 'text-warning'
    return 'text-danger'
  }
  
  return (
    <div className="glass-card p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Project Health</h3>
        <span className={`text-2xl font-bold ${getScoreColor(score)}`}>{score}%</span>
      </div>
      
      <div className="relative w-32 h-32 mx-auto mb-6">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <motion.circle cx="50" cy="50" r="45" fill="none" stroke="url(#gradient)" strokeWidth="8" strokeLinecap="round"
            initial={{ strokeDasharray: "0 283" }}
            animate={{ strokeDasharray: `${(score / 100) * 283} 283` }}
            transition={{ duration: 1.5, ease: "easeOut" }} />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00d4ff" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold">{score}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric, index) => (
          <motion.div key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-surface-light/50 rounded-xl p-3"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-gray-400">{metric.label}</span>
              {metric.trend === 'up' ? <TrendingUp className="w-3 h-3 text-success" /> : <TrendingDown className="w-3 h-3 text-danger" />}
            </div>
            <div className="flex items-end gap-2">
              <span className={`text-lg font-semibold ${getScoreColor(metric.value)}`}>{metric.value}%</span>
              <div className="flex-1 h-1.5 bg-surface rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
