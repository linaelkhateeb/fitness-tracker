import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Save, 
  Target, 
  Calendar, 
  TrendingUp,
  Weight,
  Activity,
  Utensils,
  Award
} from 'lucide-react'
import { useData } from '../../context/DataContext'
import { showToast } from '../../components/ui/ToastContainer'

const CreateGoal = () => {
  const navigate = useNavigate()
  const { addGoal } = useData()
  
  const [formData, setFormData] = useState({
    title: '',
    type: 'weight',
    description: '',
    targetValue: '',
    currentValue: '',
    deadline: '',
    unit: 'kg'
  })
  
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const goalTypes = [
    { value: 'weight', label: 'Weight Loss/Gain', icon: Weight, unit: 'kg' },
    { value: 'workout', label: 'Workout Frequency', icon: Activity, unit: 'sessions' },
    { value: 'nutrition', label: 'Nutrition', icon: Utensils, unit: 'calories' },
    { value: 'strength', label: 'Strength', icon: Award, unit: 'kg' },
    { value: 'endurance', label: 'Endurance', icon: TrendingUp, unit: 'minutes' }
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleTypeChange = (type) => {
    const selectedType = goalTypes.find(t => t.value === type)
    setFormData(prev => ({
      ...prev,
      type,
      unit: selectedType.unit
    }))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title) newErrors.title = 'Goal title is required'
    if (!formData.type) newErrors.type = 'Goal type is required'
    if (!formData.targetValue) newErrors.targetValue = 'Target value is required'
    if (!formData.currentValue) newErrors.currentValue = 'Current value is required'
    if (!formData.deadline) newErrors.deadline = 'Deadline is required'
    
    const target = parseFloat(formData.targetValue)
    const current = parseFloat(formData.currentValue)
    
    if (isNaN(target) || target <= 0) {
      newErrors.targetValue = 'Target must be a positive number'
    }
    
    if (isNaN(current) || current < 0) {
      newErrors.currentValue = 'Current value must be a positive number'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsLoading(true)
    
    try {
      const goalData = {
        ...formData,
        targetValue: parseFloat(formData.targetValue),
        currentValue: parseFloat(formData.currentValue),
        progress: 0 // Will be calculated based on actual progress
      }
      
      addGoal(goalData)
      showToast('success', 'Goal created successfully!')
      navigate('/dashboard/goals')
    } catch (error) {
      showToast('error', 'Failed to create goal. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center space-x-4"
      >
        <button
          onClick={() => navigate('/dashboard/goals')}
          className="p-2 rounded-lg hover:bg-dark-card transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5 text-gray-400" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-white">Create Goal</h1>
          <p className="text-gray-400">Set a new fitness goal to track your progress</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
                <Target className="h-5 w-5 text-primary-400" />
                <span>Goal Details</span>
              </h2>

              {/* Goal Type Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Goal Type *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {goalTypes.map((type) => {
                    const Icon = type.icon
                    return (
                      <motion.button
                        key={type.value}
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleTypeChange(type.value)}
                        className={`p-4 rounded-lg border transition-all duration-200 ${
                          formData.type === type.value
                            ? 'border-primary-500 bg-primary-500/10 text-primary-400'
                            : 'border-dark-border bg-dark-card/50 text-gray-400 hover:border-primary-500/50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="h-5 w-5" />
                          <span className="font-medium">{type.label}</span>
                        </div>
                      </motion.button>
                    )
                  })}
                </div>
                {errors.type && (
                  <p className="mt-1 text-sm text-red-400">{errors.type}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Goal Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Goal Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className={`input-field w-full ${errors.title ? 'border-red-500' : ''}`}
                    placeholder="e.g., Lose 10kg, Run 5K"
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-400">{errors.title}</p>
                  )}
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    className="input-field w-full resize-none"
                    placeholder="Describe your goal and why it's important to you..."
                  />
                </div>

                {/* Current Value */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Current Value *
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="currentValue"
                      value={formData.currentValue}
                      onChange={handleChange}
                      step="0.1"
                      className={`input-field w-full pr-16 ${errors.currentValue ? 'border-red-500' : ''}`}
                      placeholder="0"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      {formData.unit}
                    </span>
                  </div>
                  {errors.currentValue && (
                    <p className="mt-1 text-sm text-red-400">{errors.currentValue}</p>
                  )}
                </div>

                {/* Target Value */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Target Value *
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      name="targetValue"
                      value={formData.targetValue}
                      onChange={handleChange}
                      step="0.1"
                      className={`input-field w-full pr-16 ${errors.targetValue ? 'border-red-500' : ''}`}
                      placeholder="0"
                    />
                    <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      {formData.unit}
                    </span>
                  </div>
                  {errors.targetValue && (
                    <p className="mt-1 text-sm text-red-400">{errors.targetValue}</p>
                  )}
                </div>

                {/* Deadline */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Deadline *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className={`input-field pl-10 w-full ${errors.deadline ? 'border-red-500' : ''}`}
                    />
                  </div>
                  {errors.deadline && (
                    <p className="mt-1 text-sm text-red-400">{errors.deadline}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating Goal...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Save className="h-4 w-4" />
                  <span>Create Goal</span>
                </div>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Goal Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Goal Setting Tips</h2>
            
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-primary-500/10 border border-primary-500/20">
                <h3 className="text-sm font-semibold text-primary-400 mb-2">Be Specific</h3>
                <p className="text-xs text-gray-300">
                  Set clear, specific goals. Instead of "lose weight", try "lose 10kg in 3 months".
                </p>
              </div>

              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <h3 className="text-sm font-semibold text-green-400 mb-2">Make it Measurable</h3>
                <p className="text-xs text-gray-300">
                  Track your progress with numbers. This helps you stay motivated and see improvements.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                <h3 className="text-sm font-semibold text-yellow-400 mb-2">Set Realistic Deadlines</h3>
                <p className="text-xs text-gray-300">
                  Give yourself enough time to achieve your goal without rushing.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <h3 className="text-sm font-semibold text-blue-400 mb-2">Track Progress</h3>
                <p className="text-xs text-gray-300">
                  Regular monitoring helps you stay on track and make adjustments when needed.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default CreateGoal
