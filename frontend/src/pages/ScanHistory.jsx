import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Calendar, Filter, Search } from 'lucide-react'
import ScanCard from '../components/dashboard/ScanCard'

export default function ScanHistory() {
  const navigate = useNavigate()
  const [scans, setScans] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    setScans([
      { id: '1', name: 'e-commerce-app', type: 'github', status: 'completed', score: 87, issues: { low: 12, medium: 5, high: 2 }, createdAt: new Date(Date.now() - 86400000).toISOString() },
      { id: '2', name: 'landing-page.zip', type: 'zip', status: 'completed', score: 92, issues: { low: 8, medium: 3, high: 0 }, createdAt: new Date(Date.now() - 172800000).toISOString() },
      { id: '3', name: 'api-service', type: 'url', status: 'running', issues: { low: 0, medium: 0, high: 0 }, createdAt: new Date(Date.now() - 3600000).toISOString() }
    ])
  }, [])

  const filteredScans = scans.filter(scan => filter === 'all' || scan.status === filter)

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Scan History</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search scans..." className="pl-10 pr-4 py-2 bg-surface-light border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary" />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="px-4 py-2 bg-surface-light border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary">
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="running">Running</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredScans.map((scan, index) => (
          <motion.div key={scan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <ScanCard scan={scan} onClick={() => navigate(`/scan/${scan.id}`)} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
