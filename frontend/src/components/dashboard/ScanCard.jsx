import { motion } from 'framer-motion'
import { FileCode, Globe, Github, CheckCircle2, XCircle, Clock, Loader2 } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'

const typeIcons = { zip: FileCode, github: Github, url: Globe }
const statusConfig = {
  completed: { icon: CheckCircle2, color: 'text-success', bg: 'bg-success/20' },
  failed: { icon: XCircle, color: 'text-danger', bg: 'bg-danger/20' },
  running: { icon: Loader2, color: 'text-primary', bg: 'bg-primary/20' },
  pending: { icon: Clock, color: 'text-warning', bg: 'bg-warning/20' }
}

export default function ScanCard({ scan, onClick }) {
  const TypeIcon = typeIcons[scan.type] || FileCode
  const status = statusConfig[scan.status] || statusConfig.pending
  const StatusIcon = status.icon
  
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="glass-card p-5 rounded-2xl cursor-pointer group hover:border-primary/30 transition-colors"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-light flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <TypeIcon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-semibold text-sm truncate max-w-[150px]">{scan.name}</h4>
            <p className="text-xs text-gray-400">{scan.type.toUpperCase()}</p>
          </div>
        </div>
        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${status.bg}`}>
          <StatusIcon className={`w-3.5 h-3.5 ${status.color} ${scan.status === 'running' ? 'animate-spin' : ''}`} />
          <span className={`text-xs font-medium ${status.color}`}>{scan.status}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="text-center">
          <p className="text-lg font-semibold text-success">{scan.issues?.low || 0}</p>
          <p className="text-xs text-gray-400">Low</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-warning">{scan.issues?.medium || 0}</p>
          <p className="text-xs text-gray-400">Med</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-danger">{scan.issues?.high || 0}</p>
          <p className="text-xs text-gray-400">High</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-400">
          {formatDistanceToNow(new Date(scan.createdAt), { addSuffix: true })}
        </p>
        <p className="text-sm font-medium">Score: {scan.score || 'N/A'}</p>
      </div>
    </motion.div>
  )
}
