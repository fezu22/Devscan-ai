import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, Shield, Code2, Zap, AlertCircle, CheckCircle2 } from 'lucide-react'

const severityColors = {
  critical: 'text-danger bg-danger/20',
  high: 'text-warning bg-warning/20',
  medium: 'text-primary bg-primary/20',
  low: 'text-success bg-success/20'
}

export default function ScanResults() {
  const { scanId } = useParams()
  const navigate = useNavigate()
  const [scan, setScan] = useState(null)
  const [activeTab, setActiveTab] = useState('security')

  useEffect(() => {
    // Mock data - replace with API call
    setScan({
      id: scanId,
      name: 'e-commerce-app',
      status: 'completed',
      score: 87,
      createdAt: new Date().toISOString(),
      results: {
        security: { score: 92, issues: [{ severity: 'high', file: 'auth.js', line: 45, message: 'Hardcoded API key detected', code: 'const API_KEY = "sk-1234567890abcdef"' }] },
        quality: { score: 85, issues: [{ severity: 'medium', file: 'utils.js', line: 120, message: 'Function too long (85 lines)', code: 'function processData() { ... }' }] },
        performance: { score: 78, issues: [] }
      }
    })
  }, [scanId])

  if (!scan) return <div className="flex items-center justify-center h-screen">Loading...</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/dashboard')} className="flex items-center gap-2 text-gray-400 hover:text-white">
          <ArrowLeft className="w-5 h-5" /> Back to Dashboard
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-xl">
          <Download className="w-4 h-4" /> Export PDF
        </button>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">{scan.name}</h1>
            <p className="text-gray-400">Scan ID: {scan.id}</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-primary">{scan.score}%</div>
            <p className="text-sm text-gray-400">Overall Score</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { key: 'security', icon: Shield, label: 'Security', score: scan.results?.security?.score },
            { key: 'quality', icon: Code2, label: 'Quality', score: scan.results?.quality?.score },
            { key: 'performance', icon: Zap, label: 'Performance', score: scan.results?.performance?.score }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`p-4 rounded-xl border-2 transition-all ${
                activeTab === tab.key ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/30'
              }`}
            >
              <tab.icon className={`w-6 h-6 mx-auto mb-2 ${activeTab === tab.key ? 'text-primary' : 'text-gray-400'}`} />
              <p className="font-semibold">{tab.label}</p>
              <p className="text-2xl font-bold">{tab.score}%</p>
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-lg font-semibold mb-4 capitalize">{activeTab} Issues</h3>
        <div className="space-y-4">
          {scan.results?.[activeTab]?.issues?.length > 0 ? (
            scan.results[activeTab].issues.map((issue, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface-light/50 rounded-xl p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${severityColors[issue.severity]}`}>
                      {issue.severity.toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-400">{issue.file}:{issue.line}</span>
                  </div>
                </div>
                <p className="text-white mb-2">{issue.message}</p>
                {issue.code && (
                  <pre className="bg-code-bg border border-code-border rounded-lg p-3 text-sm font-mono text-gray-300 overflow-x-auto">
                    {issue.code}
                  </pre>
                )}
              </motion.div>
            ))
          ) : (
            <div className="flex items-center justify-center py-12 text-gray-400">
              <CheckCircle2 className="w-6 h-6 mr-2 text-success" />
              No issues found!
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
