import { Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ProtectedRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/" replace />
  }
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {children}
    </motion.div>
  )
}
