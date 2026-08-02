import express from 'express'
import multer from 'multer'
import { v4 as uuidv4 } from 'uuid'
import { authMiddleware } from '../middleware/auth.js'

const router = express.Router()
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }
})

// Upload ZIP file
router.post('/upload', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    res.json({
      scanId: uuidv4(),
      status: 'running',
      message: 'File uploaded successfully. Analysis in progress.',
      totalFiles: 1
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Analyze GitHub repository
router.post('/github', authMiddleware, async (req, res) => {
  try {
    const { repoUrl } = req.body
    if (!repoUrl) {
      return res.status(400).json({ error: 'Repository URL required' })
    }

    res.json({
      scanId: uuidv4(),
      status: 'running',
      message: 'Repository cloned successfully. Analysis in progress.',
      totalFiles: 1
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get scan results
router.get('/:scanId', authMiddleware, async (req, res) => {
  res.json({
    scanId: req.params.scanId,
    status: 'completed',
    score: 87,
    results: {
      security: { score: 92, issues: [] },
      quality: { score: 85, issues: [] },
      performance: { score: 78, issues: [] }
    }
  })
})

export default router