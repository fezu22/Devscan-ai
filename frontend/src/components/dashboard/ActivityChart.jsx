import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Activity } from 'lucide-react'

const data = [
  { name: 'Mon', scans: 4, issues: 12 },
  { name: 'Tue', scans: 6, issues: 8 },
  { name: 'Wed', scans: 8, issues: 15 },
  { name: 'Thu', scans: 5, issues: 10 },
  { name: 'Fri', scans: 9, issues: 20 },
  { name: 'Sat', scans: 3, issues: 5 },
  { name: 'Sun', scans: 2, issues: 3 },
]

export default function ActivityChart() {
  const [activeTab, setActiveTab] = useState('scans')

  return (
    <div className="glass-card p-6 rounded-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">Scan Activity</h3>
            <p className="text-sm text-gray-400">Last 7 days</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('scans')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'scans' ? 'bg-primary/20 text-primary' : 'text-gray-400 hover:text-white'
            }`}
          >
            Scans
          </button>
          <button
            onClick={() => setActiveTab('issues')}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'issues' ? 'bg-primary/20 text-primary' : 'text-gray-400 hover:text-white'
            }`}
          >
            Issues
          </button>
        </div>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                backdropFilter: 'blur(8px)'
              }}
              labelStyle={{ color: '#fff', marginBottom: '8px' }}
            />
            <Bar
              dataKey={activeTab === 'scans' ? 'scans' : 'issues'}
              fill="url(--bar-gradient)"
              radius={[8, 8, 0, 0]}
            />
            <defs>
              <linearGradient id="bar-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00d4ff" stopOpacity={1} />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity={0.8} />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
