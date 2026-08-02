import { motion } from 'framer-motion'
import { useState } from 'react'

export default function HolographicCard({ children, className = '', glowColor = '#00d4ff' }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setMousePosition({ x, y })
  }
  
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="absolute inset-0 opacity-30 transition-opacity duration-300"
        style={{ background: isHovered ? `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, ${glowColor}40, transparent 60%)` : 'transparent' }} />
      <motion.div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(0, 212, 255, 0.1) 50%, transparent 100%)', height: '100%' }}
        animate={{ y: ['-100%', '100%'] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} />
      <div className="absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{ boxShadow: isHovered ? `inset 0 0 30px ${glowColor}30, 0 0 30px ${glowColor}20` : 'inset 0 0 20px rgba(255,255,255,0.05)', border: `1px solid ${isHovered ? glowColor + '40' : 'rgba(255,255,255,0.1)'}`, borderRadius: 'inherit' }} />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
