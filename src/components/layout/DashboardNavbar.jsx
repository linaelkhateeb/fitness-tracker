import React from 'react'
import { motion } from 'framer-motion'
import { Menu, Bell, Search, Moon, Sun, LogOut } from 'lucide-react'

const DashboardNavbar = ({ user, onMenuClick, onLogout, onThemeToggle, isDark }) => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-dark-card border-b border-dark-border px-6 py-4"
    >
      <div className="flex items-center justify-between">
        {/* Left side - Menu button and search */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-dark-border transition-colors duration-200"
          >
            <Menu className="h-5 w-5 text-gray-400" />
          </button>
          
          <div className="hidden md:flex items-center space-x-2 bg-dark-bg/50 rounded-lg px-3 py-2 border border-dark-border">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search workouts, meals, goals..."
              className="bg-transparent border-none outline-none text-sm text-white placeholder-gray-400 w-64"
            />
          </div>
        </div>

        {/* Right side - Notifications, theme toggle, user menu */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative p-2 rounded-lg hover:bg-dark-border transition-colors duration-200"
          >
            <Bell className="h-5 w-5 text-gray-400" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary-500 rounded-full"></span>
          </motion.button>

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onThemeToggle}
            className="p-2 rounded-lg hover:bg-dark-border transition-colors duration-200"
          >
            {isDark ? (
              <Sun className="h-5 w-5 text-yellow-400" />
            ) : (
              <Moon className="h-5 w-5 text-gray-400" />
            )}
          </motion.button>

          {/* User Menu */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-white">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-gray-400">
                {user?.email || 'user@example.com'}
              </p>
            </div>
            
            <div className="relative group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center cursor-pointer"
              >
                <span className="text-white font-semibold">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
              </motion.div>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 glass-card opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-2">
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-dark-border rounded-lg transition-colors duration-200">
                    Profile
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-dark-border rounded-lg transition-colors duration-200">
                    Settings
                  </button>
                  <hr className="my-1 border-dark-border" />
                  <button
                    onClick={onLogout}
                    className="w-full text-left px-3 py-2 text-sm text-red-400 hover:bg-dark-border rounded-lg transition-colors duration-200 flex items-center space-x-2"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default DashboardNavbar
