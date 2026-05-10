import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Target, 
  TrendingUp, 
  Calendar, 
  Award,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { useData } from '../../context/DataContext'
import ProgressCard from '../../components/ui/ProgressCard'

const GoalsOverview = () => {
  const { goals } = useData()
  const [filteredGoals, setFilteredGoals] = useState(goals)
  const [filterStatus, setFilterStatus] = useState('all')

  useEffect(() => {
    let filtered = goals

    if (filterStatus === 'active') {
      filtered = goals.filter(goal => goal.progress < 100)
    } else if (filterStatus === 'completed') {
      filtered = goals.filter(goal => goal.progress >= 100)
    }

    setFilteredGoals(filtered)
  }, [filterStatus, goals])

  const getStatusColor = (progress) => {
    if (progress >= 100) return 'text-green-400 bg-green-500/10'
    if (progress >= 50) return 'text-yellow-400 bg-yellow-500/10'
    return 'text-red-400 bg-red-500/10'
  }

  const getStatusIcon = (progress) => {
    if (progress >= 100) return CheckCircle
    if (progress >= 50) return TrendingUp
    return AlertCircle
  }

  const getGoalTypeColor = (type) => {
    switch (type) {
      case 'weight': return 'text-blue-400'
      case 'workout': return 'text-green-400'
      case 'nutrition': return 'text-orange-400'
      case 'strength': return 'text-purple-400'
      default: return 'text-gray-400'
    }
  }

  const getDaysRemaining = (deadline) => {
    const today = new Date()
    const deadlineDate = new Date(deadline)
    const diffTime = deadlineDate - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Goals</h1>
          <p className="text-gray-400">
            Track your fitness goals and monitor your progress
          </p>
        </div>
        <Link
          to="/dashboard/goals/create"
          className="btn-primary inline-flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4" />
          <span>Create Goal</span>
        </Link>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-primary-500/10">
              <Target className="h-6 w-6 text-primary-400" />
            </div>
            <span className="text-2xl font-bold text-white">{goals.length}</span>
          </div>
          <p className="text-sm text-gray-400">Total Goals</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-green-500/10">
              <TrendingUp className="h-6 w-6 text-green-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {goals.filter(g => g.progress >= 100).length}
            </span>
          </div>
          <p className="text-sm text-gray-400">Completed</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-yellow-500/10">
              <Clock className="h-6 w-6 text-yellow-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {goals.filter(g => g.progress < 100).length}
            </span>
          </div>
          <p className="text-sm text-gray-400">In Progress</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-blue-500/10">
              <Award className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {goals.length > 0 ? Math.round(goals.reduce((sum, g) => sum + g.progress, 0) / goals.length) : 0}%
            </span>
          </div>
          <p className="text-sm text-gray-400">Avg Progress</p>
        </motion.div>
      </div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-2"
      >
        <div className="flex space-x-2">
          {[
            { value: 'all', label: 'All Goals' },
            { value: 'active', label: 'Active' },
            { value: 'completed', label: 'Completed' }
          ].map((filter) => (
            <button
              key={filter.value}
              onClick={() => setFilterStatus(filter.value)}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                filterStatus === filter.value
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-dark-card'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Goals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGoals.length > 0 ? (
          filteredGoals.map((goal, index) => {
            const StatusIcon = getStatusIcon(goal.progress)
            const daysRemaining = getDaysRemaining(goal.deadline)
            
            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="stat-card group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getStatusColor(goal.progress)}`}>
                    <StatusIcon className="h-3 w-3" />
                    <span>
                      {goal.progress >= 100 ? 'Completed' : goal.progress >= 50 ? 'On Track' : 'Behind'}
                    </span>
                  </div>
                  <div className={`text-sm font-medium ${getGoalTypeColor(goal.type)}`}>
                    {goal.type}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors duration-200">
                  {goal.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {goal.description || 'No description available'}
                </p>

                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Progress</span>
                    <span>{Math.round(goal.progress)}%</span>
                  </div>
                  <div className="w-full bg-dark-border rounded-full h-2">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        goal.progress >= 100 ? 'bg-green-500' :
                        goal.progress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {goal.deadline ? new Date(goal.deadline).toLocaleDateString() : 'No deadline'}
                    </span>
                  </div>
                  {goal.deadline && (
                    <span className={`font-medium ${
                      daysRemaining < 7 ? 'text-red-400' : 
                      daysRemaining < 30 ? 'text-yellow-400' : 'text-green-400'
                    }`}>
                      {daysRemaining > 0 ? `${daysRemaining} days` : 'Overdue'}
                    </span>
                  )}
                </div>

                <div className="flex space-x-2">
                  <Link
                    to={`/dashboard/goals/${goal.id}`}
                    className="flex-1 btn-primary text-sm py-2"
                  >
                    View Progress
                  </Link>
                </div>
              </motion.div>
            )
          })
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full text-center py-12"
          >
            <Target className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              {filterStatus === 'completed' ? 'No completed goals yet' : 'No goals found'}
            </h3>
            <p className="text-gray-400 mb-6">
              {filterStatus === 'completed' 
                ? 'Complete some goals to see them here'
                : filterStatus === 'active'
                ? 'All goals have been completed!'
                : 'Start by creating your first fitness goal'
              }
            </p>
            {filterStatus === 'all' && (
              <Link
                to="/dashboard/goals/create"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Create Your First Goal</span>
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default GoalsOverview
