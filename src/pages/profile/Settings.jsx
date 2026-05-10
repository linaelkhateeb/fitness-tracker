import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  User, 
  Bell, 
  Shield, 
  Database, 
  Moon, 
  Sun,
  Mail,
  Lock,
  Globe,
  Smartphone,
  HelpCircle,
  LogOut,
  Save
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'
import { showToast } from '../../components/ui/ToastContainer'

const Settings = () => {
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()
  
  const [settings, setSettings] = useState({
    email: user?.email || '',
    notifications: {
      email: true,
      push: true,
      workoutReminders: true,
      goalDeadlines: true,
      weeklyReports: false
    },
    privacy: {
      profilePublic: false,
      shareProgress: true,
      dataAnalytics: true
    },
    units: {
      weight: 'kg',
      distance: 'km',
      temperature: 'celsius'
    }
  })

  const [activeTab, setActiveTab] = useState('general')
  const [isLoading, setIsLoading] = useState(false)

  const tabs = [
    { id: 'general', label: 'General', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'data', label: 'Data & Storage', icon: Database }
  ]

  const handleNotificationChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: value
      }
    }))
  }

  const handlePrivacyChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [key]: value
      }
    }))
  }

  const handleUnitsChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      units: {
        ...prev.units,
        [key]: value
      }
    }))
  }

  const handleSave = async () => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      showToast('success', 'Settings saved successfully!')
    } catch (error) {
      showToast('error', 'Failed to save settings. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleExportData = () => {
    const data = {
      profile: user,
      settings: settings,
      exportDate: new Date().toISOString()
    }
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'fittrack-data.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    showToast('success', 'Data exported successfully!')
  }

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      if (window.confirm('This will permanently delete all your data. Are you absolutely sure?')) {
        showToast('info', 'Account deletion feature coming soon')
      }
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">
          Manage your account preferences and privacy settings
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="glass-card p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-primary-500/10 text-primary-400 border-l-4 border-primary-500'
                        : 'text-gray-300 hover:bg-dark-card hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          {/* General Settings */}
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="glass-card p-6">
                <h2 className="text-xl font-semibold text-white mb-6">General Settings</h2>
                
                <div className="space-y-6">
                  {/* Theme */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Appearance
                    </label>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-dark-card/50 border border-dark-border">
                      <div className="flex items-center space-x-3">
                        {isDark ? (
                          <Moon className="h-5 w-5 text-primary-400" />
                        ) : (
                          <Sun className="h-5 w-5 text-yellow-400" />
                        )}
                        <span className="text-white">Dark Mode</span>
                      </div>
                      <button
                        onClick={toggleTheme}
                        className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-500 transition-colors"
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            isDark ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Units */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Units
                    </label>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 rounded-lg bg-dark-card/50 border border-dark-border">
                        <span className="text-white">Weight</span>
                        <select
                          value={settings.units.weight}
                          onChange={(e) => handleUnitsChange('weight', e.target.value)}
                          className="bg-dark-card border border-dark-border rounded px-3 py-1 text-white"
                        >
                          <option value="kg">Kilograms (kg)</option>
                          <option value="lbs">Pounds (lbs)</option>
                        </select>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 rounded-lg bg-dark-card/50 border border-dark-border">
                        <span className="text-white">Distance</span>
                        <select
                          value={settings.units.distance}
                          onChange={(e) => handleUnitsChange('distance', e.target.value)}
                          className="bg-dark-card border border-dark-border rounded px-3 py-1 text-white"
                        >
                          <option value="km">Kilometers (km)</option>
                          <option value="miles">Miles</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Language */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Language
                    </label>
                    <div className="flex items-center justify-between p-4 rounded-lg bg-dark-card/50 border border-dark-border">
                      <div className="flex items-center space-x-3">
                        <Globe className="h-5 w-5 text-primary-400" />
                        <span className="text-white">Language</span>
                      </div>
                      <select className="bg-dark-card border border-dark-border rounded px-3 py-1 text-white">
                        <option value="en">English</option>
                        <option value="es">Español</option>
                        <option value="fr">Français</option>
                        <option value="de">Deutsch</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="glass-card p-6">
                <h2 className="text-xl font-semibold text-white mb-6">Notification Preferences</h2>
                
                <div className="space-y-4">
                  {[
                    { key: 'email', label: 'Email Notifications', icon: Mail },
                    { key: 'push', label: 'Push Notifications', icon: Smartphone },
                    { key: 'workoutReminders', label: 'Workout Reminders', icon: Bell },
                    { key: 'goalDeadlines', label: 'Goal Deadlines', icon: Bell },
                    { key: 'weeklyReports', label: 'Weekly Progress Reports', icon: Bell }
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 rounded-lg bg-dark-card/50 border border-dark-border">
                      <div className="flex items-center space-x-3">
                        <item.icon className="h-5 w-5 text-primary-400" />
                        <span className="text-white">{item.label}</span>
                      </div>
                      <button
                        onClick={() => handleNotificationChange(item.key, !settings.notifications[item.key])}
                        className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-600 transition-colors"
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            settings.notifications[item.key] ? 'translate-x-6 bg-primary-500' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Privacy */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <div className="glass-card p-6">
                <h2 className="text-xl font-semibold text-white mb-6">Privacy Settings</h2>
                
                <div className="space-y-4">
                  {[
                    { key: 'profilePublic', label: 'Make Profile Public', description: 'Allow other users to see your profile' },
                    { key: 'shareProgress', label: 'Share Progress', description: 'Share your achievements with the community' },
                    { key: 'dataAnalytics', label: 'Usage Analytics', description: 'Help us improve by sharing anonymous usage data' }
                  ].map((item) => (
                    <div key={item.key} className="p-4 rounded-lg bg-dark-card/50 border border-dark-border">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <Shield className="h-5 w-5 text-primary-400" />
                          <span className="text-white font-medium">{item.label}</span>
                        </div>
                        <button
                          onClick={() => handlePrivacyChange(item.key, !settings.privacy[item.key])}
                          className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-600 transition-colors"
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              settings.privacy[item.key] ? 'translate-x-6 bg-primary-500' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                      <p className="text-sm text-gray-400 ml-8">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Data & Storage */}
          {activeTab === 'data' && (
            <div className="space-y-6">
              <div className="glass-card p-6">
                <h2 className="text-xl font-semibold text-white mb-6">Data & Storage</h2>
                
                <div className="space-y-4">
                  <button
                    onClick={handleExportData}
                    className="w-full flex items-center justify-between p-4 rounded-lg bg-dark-card/50 border border-dark-border hover:border-primary-500 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <Database className="h-5 w-5 text-primary-400" />
                      <div className="text-left">
                        <span className="text-white font-medium">Export Your Data</span>
                        <p className="text-sm text-gray-400">Download all your data in JSON format</p>
                      </div>
                    </div>
                    <span className="text-primary-400">Export</span>
                  </button>

                  <div className="p-4 rounded-lg bg-dark-card/50 border border-dark-border">
                    <div className="flex items-center space-x-3 mb-2">
                      <Lock className="h-5 w-5 text-primary-400" />
                      <span className="text-white font-medium">Delete Account</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">
                      Permanently delete your account and all associated data
                    </p>
                    <button
                      onClick={handleDeleteAccount}
                      className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors duration-200"
                    >
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <motion.button
            onClick={handleSave}
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Saving...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center space-x-2">
                <Save className="h-4 w-4" />
                <span>Save Settings</span>
              </div>
            )}
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default Settings
