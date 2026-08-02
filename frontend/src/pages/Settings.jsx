import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bell, Moon, Globe, Shield, Database } from 'lucide-react'

export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: true,
    autoScan: false,
    language: 'en'
  })

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>

      <div className="glass-card p-6 rounded-2xl space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-6 h-6 text-primary" />
            <div>
              <h3 className="font-semibold">Notifications</h3>
              <p className="text-sm text-gray-400">Receive alerts when scans complete</p>
            </div>
          </div>
          <button
            onClick={() => toggleSetting('notifications')}
            className={`w-12 h-6 rounded-full transition-colors ${settings.notifications ? 'bg-primary' : 'bg-surface-light'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings.notifications ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Moon className="w-6 h-6 text-primary" />
            <div>
              <h3 className="font-semibold">Dark Mode</h3>
              <p className="text-sm text-gray-400">Use dark theme interface</p>
            </div>
          </div>
          <button
            onClick={() => toggleSetting('darkMode')}
            className={`w-12 h-6 rounded-full transition-colors ${settings.darkMode ? 'bg-primary' : 'bg-surface-light'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings.darkMode ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary" />
            <div>
              <h3 className="font-semibold">Auto Scan</h3>
              <p className="text-sm text-gray-400">Automatically scan on file changes</p>
            </div>
          </div>
          <button
            onClick={() => toggleSetting('autoScan')}
            className={`w-12 h-6 rounded-full transition-colors ${settings.autoScan ? 'bg-primary' : 'bg-surface-light'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white transition-transform ${settings.autoScan ? 'translate-x-6' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Globe className="w-6 h-6 text-primary" />
            <div>
              <h3 className="font-semibold">Language</h3>
              <p className="text-sm text-gray-400">Select your preferred language</p>
            </div>
          </div>
          <select value={settings.language} onChange={(e) => setSettings({...settings, language: e.target.value})} className="px-4 py-2 bg-surface-light border border-white/10 rounded-xl text-sm focus:outline-none focus:border-primary">
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
          </select>
        </div>
      </div>

      <div className="glass-card p-6 rounded-2xl">
        <h3 className="text-lg font-semibold mb-4">Privacy & Security</h3>
        <div className="space-y-4">
          <button className="w-full flex items-center justify-between p-4 bg-surface-light/50 rounded-xl hover:bg-surface-light transition-colors">
            <div className="flex items-center gap-3">
              <Database className="w-5 h-5 text-primary" />
              <span>Export My Data</span>
            </div>
          </button>
          <button className="w-full flex items-center justify-between p-4 bg-danger/20 text-danger rounded-xl hover:bg-danger/30 transition-colors">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5" />
              <span>Delete Account</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
