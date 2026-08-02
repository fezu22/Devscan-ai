import { useState } from 'react'
import { motion } from 'framer-motion'
import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, ScanLine, History, FolderGit2, Settings, Zap, ChevronLeft, ChevronRight } from 'lucide-react'

const menuItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/scan/new', icon: ScanLine, label: 'New Scan' },
  { path: '/history', icon: History, label: 'Scan History' },
  { path: '/projects', icon: FolderGit2, label: 'Projects' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  
  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 260 }}
      className="h-screen glass-card border-r border-white/10 flex flex-col sticky top-0"
    >
      <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          {!collapsed && (
            <motion.span className="font-bold text-xl gradient-text">
              DevScan
            </motion.span>
          )}
        </div>
        <button onClick={() => setCollapsed(!collapsed)} className="p-1 hover:bg-white/5 rounded-lg">
          {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
        </button>
      </div>
      
      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                isActive 
                  ? 'bg-primary/20 text-primary border border-primary/30' 
                  : 'hover:bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : ''}`} />
              {!collapsed && <span className="font-medium text-sm">{item.label}</span>}
            </NavLink>
          )
        })}
      </nav>
    </motion.aside>
  )
}
