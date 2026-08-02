import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Plus, FileCode, Globe, Github, TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react'

const quickActions = [
  { icon: FileCode, label: 'Upload ZIP', path: '/scan/new?type=zip', color: '#00d4ff' },
  { icon: Github, label: 'GitHub Repo', path: '/scan/new?type=github', color: '#7c3aed' },
  { icon: Globe, label: 'Website', path: '/scan/new?type=url', color: '#f472b6' }
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [stats] = useState({ totalScans: 47, totalIssues: 156, avgScore: 84, criticalIssues: 3 })

  const healthMetrics = [
    { label: 'Code Quality', value: 88, trend: 'up' },
    { label: 'Security', value: 92, trend: 'up' },
    { label: 'Performance', value: 76, trend: 'down' },
    { label: 'Architecture', value: 85, trend: 'up' }
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-400 mt-1">Welcome back, {user?.displayName || 'Developer'}</p>
        </div>
        <button onClick={() => navigate('/scan/new')} className="px-6 py-3 bg-primary hover:bg-primary-dark rounded-xl font-semibold text-white flex items-center gap-2">
          <Plus className="w-5 h-5" />
          New Scan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {quickActions.map((action, index) => (
          <motion.button key={action.label} whileHover={{ scale: 1.02 }} onClick={() => navigate(action.path)} className="glass-card p-6 rounded-2xl text-left hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${action.color}20` }}>
              <action.icon className="w-6 h-6" style={{ color: action.color }} />
            </div>
            <h3 className="font-semibold text-lg">{action.label}</h3>
            <p className="text-sm text-gray-400 mt-1">Start a new analysis</p>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[{ label: 'Total Scans', value: stats.totalScans, icon: CheckCircle2, color: 'text-success' }, { label: 'Issues Found', value: stats.totalIssues, icon: AlertCircle, color: 'text-warning' }, { label: 'Avg Score', value: `${stats.avgScore}%`, icon: TrendingUp, color: 'text-primary' }, { label: 'Critical', value: stats.criticalIssues, icon: Clock, color: 'text-danger' }].map((stat, index) => (
          <motion.div key={stat.label} className="glass-card p-4 rounded-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-gray-400">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-lg font-semibold mb-4">Project Health</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {healthMetrics.map((metric, index) => (
            <div key={metric.label} className="bg-surface-light/50 rounded-xl p-3">
              <p className="text-xs text-gray-400 mb-2">{metric.label}</p>
              <div className="flex items-end gap-2">
                <span className="text-lg font-semibold text-primary">{metric.value}%</span>
                <div className="flex-1 h-1.5 bg-surface rounded-full overflow-hidden">
                  <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: `${metric.value}%` }} transition={{ duration: 1, delay: index * 0.1 }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
