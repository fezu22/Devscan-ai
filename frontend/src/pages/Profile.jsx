import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../hooks/useAuth'
import { User, Mail, Calendar, Shield, Edit2, Save } from 'lucide-react'

export default function Profile() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    email: user?.email || ''
  })

  const handleSave = () => {
    setIsEditing(false)
    // Save logic here
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Profile</h1>

      <div className="glass-card p-6 rounded-2xl">
        <div className="flex items-center gap-6 mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-3xl font-bold">
            {user?.displayName?.[0] || user?.email?.[0] || 'U'}
          </div>
          <div>
            <h2 className="text-2xl font-semibold">{user?.displayName || 'Developer'}</h2>
            <p className="text-gray-400">{user?.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-surface-light/50 rounded-xl">
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-primary" />
              <span>Display Name</span>
            </div>
            {isEditing ? (
              <input type="text" value={formData.displayName} onChange={(e) => setFormData({...formData, displayName: e.target.value})} className="bg-surface border border-white/10 rounded-lg px-3 py-1" />
            ) : (
              <span className="text-gray-400">{user?.displayName}</span>
            )}
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-light/50 rounded-xl">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary" />
              <span>Email</span>
            </div>
            <span className="text-gray-400">{user?.email}</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-light/50 rounded-xl">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-primary" />
              <span>Member Since</span>
            </div>
            <span className="text-gray-400">March 2025</span>
          </div>

          <div className="flex items-center justify-between p-4 bg-surface-light/50 rounded-xl">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-primary" />
              <span>Account Status</span>
            </div>
            <span className="text-success">Active</span>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          {isEditing ? (
            <button onClick={handleSave} className="flex items-center gap-2 px-6 py-3 bg-success rounded-xl font-semibold">
              <Save className="w-4 h-4" /> Save Changes
            </button>
          ) : (
            <button onClick={() => setIsEditing(true)} className="flex items-center gap-2 px-6 py-3 bg-primary rounded-xl font-semibold">
              <Edit2 className="w-4 h-4" /> Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
