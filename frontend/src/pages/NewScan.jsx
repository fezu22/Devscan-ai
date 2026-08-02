import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { Upload, Github, Globe, FileCode, X, CheckCircle2, Loader2 } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

const scanTypes = [
  { id: 'zip', icon: FileCode, title: 'Upload ZIP File', description: 'Upload a compressed project file', placeholder: 'Drag & drop your ZIP file here' },
  { id: 'github', icon: Github, title: 'GitHub Repository', description: 'Analyze a GitHub repository', placeholder: 'https://github.com/username/repository' },
  { id: 'url', icon: Globe, title: 'Website URL', description: 'Analyze a live website', placeholder: 'https://example.com' }
]

export default function NewScan() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('zip')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [githubUrl, setGithubUrl] = useState('')
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [uploadedFile, setUploadedFile] = useState(null)

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/zip': ['.zip'] },
    maxSize: 50 * 1024 * 1024,
    multiple: false,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) setUploadedFile(acceptedFiles[0])
    }
  })

  const handleScan = async () => {
    setIsUploading(true)
    try {
      toast.success('Scan started!')
      navigate('/dashboard')
    } catch (error) {
      toast.error('Failed to start scan')
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">New Scan</h1>
        <p className="text-gray-400">Choose how you want to analyze your code</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {scanTypes.map((type) => {
          const Icon = type.icon
          const isActive = activeTab === type.id
          return (
            <motion.button
              key={type.id}
              onClick={() => setActiveTab(type.id)}
              className={`p-4 rounded-xl border-2 transition-all ${
                isActive ? 'border-primary bg-primary/10' : 'border-white/10 hover:border-white/30 bg-surface'
              }`}
            >
              <Icon className={`w-8 h-8 mx-auto mb-2 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
              <p className="text-sm font-medium text-center">{type.title}</p>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="glass-card p-8 rounded-2xl mb-6"
        >
          {activeTab === 'zip' && (
            <div>
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-colors ${
                  isDragActive ? 'border-primary bg-primary/5' : 'border-white/10 hover:border-white/30'
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium mb-2">
                  {isDragActive ? 'Drop your ZIP file here' : uploadedFile ? uploadedFile.name : 'Drag & drop your ZIP file here'}
                </p>
                <p className="text-sm text-gray-400">or click to browse (max 50MB)</p>
              </div>
              {uploadedFile && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-surface-light rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <FileCode className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-medium text-sm">{uploadedFile.name}</p>
                      <p className="text-xs text-gray-400">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button onClick={() => setUploadedFile(null)} className="p-2 hover:bg-white/5 rounded-lg">
                    <X className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </div>
          )}

          {activeTab === 'github' && (
            <div>
              <label className="block text-sm font-medium mb-2">GitHub Repository URL</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/username/repository"
                className="w-full px-4 py-3 bg-surface-light/50 border border-white/10 rounded-xl focus:outline-none focus:border-primary/50 transition-colors"
              />
              <p className="text-xs text-gray-400 mt-2">Enter the full URL of the public GitHub repository</p>
            </div>
          )}

          {activeTab === 'url' && (
            <div>
              <label className="block text-sm font-medium mb-2">Website URL</label>
              <input
                type="url"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full px-4 py-3 bg-surface-light/50 border border-white/10 rounded-xl focus:outline-none focus:border-primary/50 transition-colors"
              />
              <p className="text-xs text-gray-400 mt-2">Enter the full URL of the website to analyze</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {isUploading && (
        <div className="glass-card p-6 rounded-2xl mb-6">
          <div className="flex items-center gap-3 mb-3">
            <Loader2 className="w-5 h-5 text-primary animate-spin" />
            <p className="font-medium">Uploading and analyzing...</p>
          </div>
          <div className="h-2 bg-surface rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${uploadProgress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-2">{uploadProgress}% complete</p>
        </div>
      )}

      <div className="flex justify-end gap-4">
        <button onClick={() => navigate('/dashboard')} className="px-6 py-3 glass-card rounded-xl font-semibold text-white">
          Cancel
        </button>
        <button
          onClick={handleScan}
          disabled={
            (activeTab === 'zip' && !uploadedFile) ||
            (activeTab === 'github' && !githubUrl) ||
            (activeTab === 'url' && !websiteUrl) ||
            isUploading
          }
          className="px-8 py-3 bg-primary hover:bg-primary-dark disabled:bg-gray-600 disabled:cursor-not-allowed rounded-xl font-semibold text-white flex items-center gap-2"
        >
          {isUploading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Scanning...
            </>
          ) : (
            <>
              <CheckCircle2 className="w-5 h-5" />
              Start Scan
            </>
          )}
        </button>
      </div>
    </div>
  )
}
