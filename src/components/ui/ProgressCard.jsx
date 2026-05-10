import React from 'react'
import { motion } from 'framer-motion'

const ProgressCard = ({ 
  title, 
  current, 
  target, 
  unit = '', 
  color = 'primary',
  showPercentage = true,
  icon: Icon 
}) => {
  const percentage = target > 0 ? Math.min((current / target) * 100, 100) : 0
  
  const getProgressColor = () => {
    switch (color) {
      case 'success':
        return 'bg-green-500'
      case 'warning':
        return 'bg-yellow-500'
      case 'danger':
        return 'bg-red-500'
      case 'info':
        return 'bg-blue-500'
      default:
        return 'bg-primary-500'
    }
  }

  const getProgressBgColor = () => {
    switch (color) {
      case 'success':
        return 'bg-green-500/20'
      case 'warning':
        return 'bg-yellow-500/20'
      case 'danger':
        return 'bg-red-500/20'
      case 'info':
        return 'bg-blue-500/20'
      default:
        return 'bg-primary-500/20'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="stat-card"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          {Icon && (
            <div className={`p-2 rounded-lg ${getProgressBgColor()}`}>
              <Icon className={`h-5 w-5 text-${color}-400`} />
            </div>
          )}
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        {showPercentage && (
          <span className={`text-2xl font-bold text-${color}-400`}>
            {Math.round(percentage)}%
          </span>
        )}
      </div>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Current</span>
          <span className="text-white font-medium">
            {current.toLocaleString()}{unit}
          </span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Target</span>
          <span className="text-white font-medium">
            {target.toLocaleString()}{unit}
          </span>
        </div>
        
        <div className="relative">
          <div className="w-full bg-dark-border rounded-full h-3 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className={`h-full ${getProgressColor()} rounded-full relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
            </motion.div>
          </div>
        </div>
        
        <div className="flex justify-between text-xs text-gray-400">
          <span>{target - current > 0 ? `${target - current}${unit} remaining` : 'Goal achieved!'}</span>
          <span>{current}/{target}</span>
        </div>
      </div>
    </motion.div>
  )
}

export default ProgressCard
