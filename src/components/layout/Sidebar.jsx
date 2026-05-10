import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X, Dumbbell } from 'lucide-react'

const Sidebar = ({ isOpen, onClose, menuItems, currentPath }) => {
  return (
    <>
      {/* Mobile sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={`fixed top-0 left-0 z-50 w-64 h-full bg-dark-card border-r border-dark-border lg:hidden`}
      >
        <div className="flex items-center justify-between p-4 border-b border-dark-border">
          <div className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 text-primary-500" />
            <span className="text-xl font-bold gradient-text">FitTrack</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-dark-border transition-colors duration-200"
          >
            <X className="h-5 w-5 text-gray-400" />
          </button>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon
              const isActive = currentPath === item.path || 
                (item.path !== '/dashboard' && currentPath.startsWith(item.path))

              return (
                <motion.li
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={`sidebar-item ${isActive ? 'active' : ''}`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </motion.li>
              )
            })}
          </ul>
        </nav>
      </motion.aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-dark-card border-r border-dark-border">
        <div className="flex items-center space-x-2 p-6 border-b border-dark-border">
          <Dumbbell className="h-8 w-8 text-primary-500" />
          <span className="text-xl font-bold gradient-text">FitTrack</span>
        </div>

        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon
              const isActive = currentPath === item.path || 
                (item.path !== '/dashboard' && currentPath.startsWith(item.path))

              return (
                <motion.li
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.path}
                    className={`sidebar-item ${isActive ? 'active' : ''}`}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </motion.li>
              )
            })}
          </ul>
        </nav>

        {/* Bottom section with user info */}
        <div className="p-4 border-t border-dark-border">
          <div className="flex items-center space-x-3 p-3 rounded-lg bg-dark-bg/50">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center">
              <span className="text-white font-semibold">U</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">User</p>
              <p className="text-xs text-gray-400 truncate">Premium Member</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
