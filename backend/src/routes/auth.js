import express from 'express'
import { authMiddleware } from '../middleware/auth.js'

const router = express.Router()

router.get('/me', authMiddleware, (req, res) => {
  res.json({ user: req.user })
})

router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' })
})

export default router
