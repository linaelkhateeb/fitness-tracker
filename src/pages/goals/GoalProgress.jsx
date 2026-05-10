import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Calendar, 
  Target, 
  TrendingUp, 
  Award,
  Clock,
  CheckCircle,
  AlertCircle,
  Edit
} from 'lucide-react'
import { useData } from '../../context/DataContext'
import { showToast } from '../../components/ui/ToastContainer'

const GoalProgress = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { goals, updateGoal } = useData()
  const [goal, setGoal] = useState(null)
  const [progressUpdates, setProgressUpdates] = useState([])
  const [newUpdate, setNewUpdate] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const foundGoal = goals.find(g => g.id === parseInt(id))
    if (foundGoal) {
      setGoal(foundGoal)
      // Mock progress updates
      setProgressUpdates([
        {
          id: 1,
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          type: 'milestone',
          message: 'Started fitness journey',
          progress: 10
        },
        {
          id: 2,
          date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          type: 'update',
          message: 'Completed first week of workouts',
          progress: 25
        },
        {
          id: 3,
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          type: 'achievement',
          message: 'Lost 5kg - halfway there!',
          progress: 50
        }
      ])
    }
    setIsLoading(false)
  }, [id, goals])

  const handleProgressUpdate = () => {
    if (newUpdate.trim()) {
      const update = {
        id: Date.now(),
        date: new Date().toISOString(),
        type: 'update',
        message: newUpdate,
        progress: Math.min(goal.progress + 5, 100)
      }
      
      setProgressUpdates(prev => [update, ...prev])
      
      // Update goal progress
      const newProgress = Math.min(goal.progress + 5, 100)
      updateGoal(parseInt(id), { progress: newProgress })
      
      setGoal(prev => ({ ...prev, progress: newProgress }))
      setNewUpdate('')
      showToast('success', 'Progress update added!')
    }
  }

  const getDaysRemaining = () => {
    if (!goal?.deadline) return null
    const today = new Date()
    const deadline = new Date(goal.deadline)
    const diffTime = deadline - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getStatusColor = (progress) => {
    if (progress >= 100) return 'text-green-400 bg-green-500/10'
    if (progress >= 75) return 'text-blue-400 bg-blue-500/10'
    if (progress >= 50) return 'text-yellow-400 bg-yellow-500/10'
    return 'text-red-400 bg-red-500/10'
  }

  const getStatusIcon = (progress) => {
    if (progress >= 100) return CheckCircle
    if (progress >= 75) return TrendingUp
    if (progress >= 50) return Clock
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

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading goal details...</p>
        </div>
      </div>
    )
  }

  if (!goal) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Target className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Goal Not Found</h2>
          <p className="text-gray-400 mb-6">The goal you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/dashboard/goals')}
            className="btn-primary"
          >
            Back to Goals
          </button>
        </div>
      </div>
    )
  }

  const daysRemaining = getDaysRemaining()
  const StatusIcon = getStatusIcon(goal.progress)

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/dashboard/goals')}
            className="p-2 rounded-lg hover:bg-dark-card transition-colors duration-200"
          >
            <ArrowLeft className="h-5 w-5 text-gray-400" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">{goal.title}</h1>
            <p className="text-gray-400">Goal Progress</p>
          </div>
        </div>
        
        <button
          onClick={() => navigate(`/dashboard/goals/edit/${goal.id}`)}
          className="btn-secondary inline-flex items-center space-x-2"
        >
          <Edit className="h-4 w-4" />
          <span>Edit</span>
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Goal Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Goal Details */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
              <Target className="h-5 w-5 text-primary-400" />
              <span>Goal Details</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Type</label>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getGoalTypeColor(goal.type)}`}>
                  {goal.type}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Status</label>
                <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-2 ${getStatusColor(goal.progress)}`}>
                  <StatusIcon className="h-4 w-4" />
                  <span>
                    {goal.progress >= 100 ? 'Completed' : 
                     goal.progress >= 75 ? 'On Track' :
                     goal.progress >= 50 ? 'Making Progress' : 'Behind Schedule'}
                  </span>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Current Value</label>
                <p className="text-white font-medium">
                  {goal.currentValue} {goal.unit}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Target Value</label>
                <p className="text-white font-medium">
                  {goal.targetValue} {goal.unit}
                </p>
              </div>

              {goal.deadline && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Deadline</label>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <p className="text-white font-medium">
                      {new Date(goal.deadline).toLocaleDateString()}
                    </p>
                    {daysRemaining !== null && (
                      <span className={`text-sm font-medium ${
                        daysRemaining < 7 ? 'text-red-400' :
                        daysRemaining < 30 ? 'text-yellow-400' : 'text-green-400'
                      }`}>
                        ({daysRemaining} days left)
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {goal.description && (
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <p className="text-gray-300 leading-relaxed">{goal.description}</p>
              </div>
            )}
          </div>

          {/* Progress Overview */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary-400" />
              <span>Progress Overview</span>
            </h2>
            
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Overall Progress</span>
                <span>{Math.round(goal.progress)}%</span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-4">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className={`h-full rounded-full ${
                    goal.progress >= 100 ? 'bg-green-500' :
                    goal.progress >= 75 ? 'bg-blue-500' :
                    goal.progress >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Remaining</label>
                <p className="text-2xl font-bold text-white">
                  {Math.max(0, goal.targetValue - goal.currentValue)} {goal.unit}
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Completion</label>
                <p className="text-2xl font-bold text-primary-400">
                  {Math.round((goal.currentValue / goal.targetValue) * 100)}%
                </p>
              </div>
            </div>
          </div>

          {/* Progress Updates */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
              <Award className="h-5 w-5 text-primary-400" />
              <span>Progress Updates</span>
            </h2>
            
            <div className="space-y-4 mb-6">
              {progressUpdates.map((update) => (
                <motion.div
                  key={update.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="p-4 rounded-lg bg-dark-card/50 border border-dark-border"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        update.type === 'milestone' ? 'bg-blue-500' :
                        update.type === 'achievement' ? 'bg-green-500' : 'bg-gray-500'
                      }`}></div>
                      <span className="text-sm text-gray-400">
                        {new Date(update.date).toLocaleDateString()}
                      </span>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      update.type === 'milestone' ? 'bg-blue-500/10 text-blue-400' :
                      update.type === 'achievement' ? 'bg-green-500/10 text-green-400' : 'bg-gray-500/10 text-gray-400'
                    }`}>
                      {update.type}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm">{update.message}</p>
                </motion.div>
              ))}
            </div>

            {/* Add Update Form */}
            <div className="flex space-x-2">
              <input
                type="text"
                value={newUpdate}
                onChange={(e) => setNewUpdate(e.target.value)}
                placeholder="Add a progress update..."
                className="flex-1 input-field"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleProgressUpdate()
                  }
                }}
              />
              <motion.button
                onClick={handleProgressUpdate}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary px-4 py-2"
              >
                Add Update
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="stat-card"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Milestones</h3>
          
          <div className="space-y-3">
            <div className={`p-3 rounded-lg border ${
              goal.progress >= 25 ? 'border-green-500/20 bg-green-500/10' : 'border-dark-border bg-dark-card/50'
            }`}>
              <div className="flex items-center space-x-2">
                <CheckCircle className={`h-4 w-4 ${goal.progress >= 25 ? 'text-green-400' : 'text-gray-400'}`} />
                <span className={`text-sm ${goal.progress >= 25 ? 'text-white' : 'text-gray-400'}`}>
                  25% - First Quarter
                </span>
              </div>
            </div>
            
            <div className={`p-3 rounded-lg border ${
              goal.progress >= 50 ? 'border-green-500/20 bg-green-500/10' : 'border-dark-border bg-dark-card/50'
            }`}>
              <div className="flex items-center space-x-2">
                <CheckCircle className={`h-4 w-4 ${goal.progress >= 50 ? 'text-green-400' : 'text-gray-400'}`} />
                <span className={`text-sm ${goal.progress >= 50 ? 'text-white' : 'text-gray-400'}`}>
                  50% - Halfway There
                </span>
              </div>
            </div>
            
            <div className={`p-3 rounded-lg border ${
              goal.progress >= 75 ? 'border-green-500/20 bg-green-500/10' : 'border-dark-border bg-dark-card/50'
            }`}>
              <div className="flex items-center space-x-2">
                <CheckCircle className={`h-4 w-4 ${goal.progress >= 75 ? 'text-green-400' : 'text-gray-400'}`} />
                <span className={`text-sm ${goal.progress >= 75 ? 'text-white' : 'text-gray-400'}`}>
                  75% - Final Stretch
                </span>
              </div>
            </div>
            
            <div className={`p-3 rounded-lg border ${
              goal.progress >= 100 ? 'border-green-500/20 bg-green-500/10' : 'border-dark-border bg-dark-card/50'
            }`}>
              <div className="flex items-center space-x-2">
                <Award className={`h-4 w-4 ${goal.progress >= 100 ? 'text-green-400' : 'text-gray-400'}`} />
                <span className={`text-sm ${goal.progress >= 100 ? 'text-white' : 'text-gray-400'}`}>
                  100% - Goal Achieved! 🎉
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default GoalProgress
