import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Save, 
  Utensils, 
  Flame, 
  Target,
  Coffee,
  Pizza,
  Salad,
  Apple
} from 'lucide-react'
import { useData } from '../../context/DataContext'
import { showToast } from '../../components/ui/ToastContainer'

const AddMeal = () => {
  const navigate = useNavigate()
  const { addMeal } = useData()
  
  const [formData, setFormData] = useState({
    name: '',
    category: 'breakfast',
    calories: '',
    protein: '',
    carbs: '',
    fats: ''
  })
  
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const categories = [
    { value: 'breakfast', label: 'Breakfast', icon: Coffee },
    { value: 'lunch', label: 'Lunch', icon: Pizza },
    { value: 'dinner', label: 'Dinner', icon: Utensils },
    { value: 'snack', label: 'Snack', icon: Apple },
    { value: 'other', label: 'Other', icon: Salad }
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

  const calculateCalories = () => {
    const protein = parseFloat(formData.protein) || 0
    const carbs = parseFloat(formData.carbs) || 0
    const fats = parseFloat(formData.fats) || 0
    return Math.round(protein * 4 + carbs * 4 + fats * 9)
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name) newErrors.name = 'Meal name is required'
    if (!formData.category) newErrors.category = 'Category is required'
    if (!formData.calories) newErrors.calories = 'Calories are required'
    if (!formData.protein) newErrors.protein = 'Protein is required'
    if (!formData.carbs) newErrors.carbs = 'Carbs are required'
    if (!formData.fats) newErrors.fats = 'Fats are required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsLoading(true)
    
    try {
      const mealData = {
        ...formData,
        calories: parseInt(formData.calories),
        protein: parseFloat(formData.protein),
        carbs: parseFloat(formData.carbs),
        fats: parseFloat(formData.fats)
      }
      
      addMeal(mealData)
      showToast('success', 'Meal added successfully!')
      navigate('/dashboard/nutrition')
    } catch (error) {
      showToast('error', 'Failed to add meal. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const calculatedCalories = calculateCalories()

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center space-x-4"
      >
        <button
          onClick={() => navigate('/dashboard/nutrition')}
          className="p-2 rounded-lg hover:bg-dark-card transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5 text-gray-400" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-white">Add Meal</h1>
          <p className="text-gray-400">Log your nutritional intake</p>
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
                <Utensils className="h-5 w-5 text-primary-400" />
                <span>Meal Details</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Meal Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Meal Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`input-field w-full ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="e.g., Grilled Chicken Salad"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`input-field w-full ${errors.category ? 'border-red-500' : ''}`}
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="mt-1 text-sm text-red-400">{errors.category}</p>
                  )}
                </div>

                {/* Calories */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Calories *
                  </label>
                  <div className="relative">
                    <Flame className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      name="calories"
                      value={formData.calories}
                      onChange={handleChange}
                      className={`input-field pl-10 w-full ${errors.calories ? 'border-red-500' : ''}`}
                      placeholder="250"
                      min="1"
                    />
                  </div>
                  {errors.calories && (
                    <p className="mt-1 text-sm text-red-400">{errors.calories}</p>
                  )}
                </div>

                {/* Protein */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Protein (g) *
                  </label>
                  <div className="relative">
                    <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      name="protein"
                      value={formData.protein}
                      onChange={handleChange}
                      step="0.1"
                      className={`input-field pl-10 w-full ${errors.protein ? 'border-red-500' : ''}`}
                      placeholder="25"
                      min="0"
                    />
                  </div>
                  {errors.protein && (
                    <p className="mt-1 text-sm text-red-400">{errors.protein}</p>
                  )}
                </div>

                {/* Carbs */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Carbs (g) *
                  </label>
                  <div className="relative">
                    <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      name="carbs"
                      value={formData.carbs}
                      onChange={handleChange}
                      step="0.1"
                      className={`input-field pl-10 w-full ${errors.carbs ? 'border-red-500' : ''}`}
                      placeholder="30"
                      min="0"
                    />
                  </div>
                  {errors.carbs && (
                    <p className="mt-1 text-sm text-red-400">{errors.carbs}</p>
                  )}
                </div>

                {/* Fats */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Fats (g) *
                  </label>
                  <div className="relative">
                    <Target className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      name="fats"
                      value={formData.fats}
                      onChange={handleChange}
                      step="0.1"
                      className={`input-field pl-10 w-full ${errors.fats ? 'border-red-500' : ''}`}
                      placeholder="10"
                      min="0"
                    />
                  </div>
                  {errors.fats && (
                    <p className="mt-1 text-sm text-red-400">{errors.fats}</p>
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
                  <span>Saving Meal...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Save className="h-4 w-4" />
                  <span>Save Meal</span>
                </div>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Nutrition Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Nutrition Calculator</h2>

            <div className="space-y-4">
              {/* Calculated Calories */}
              <div className="p-4 rounded-lg bg-primary-500/10 border border-primary-500/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-300">Calculated Calories</span>
                  <Flame className="h-4 w-4 text-primary-400" />
                </div>
                <p className="text-2xl font-bold text-primary-400">
                  {calculatedCalories} kcal
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Based on macros: Protein (4kcal/g) • Carbs (4kcal/g) • Fats (9kcal/g)
                </p>
              </div>

              {/* Macro Breakdown */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-300">Macro Breakdown</h3>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Protein</span>
                    <span className="text-white">{formData.protein || 0}g</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Carbs</span>
                    <span className="text-white">{formData.carbs || 0}g</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Fats</span>
                    <span className="text-white">{formData.fats || 0}g</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-4 border-t border-dark-border">
                <h3 className="text-sm font-medium text-gray-300 mb-3">Quick Actions</h3>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, calories: calculatedCalories.toString() }))}
                    className="w-full btn-secondary text-sm"
                  >
                    Use Calculated Calories
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({
                      name: '',
                      category: 'breakfast',
                      calories: '',
                      protein: '',
                      carbs: '',
                      fats: ''
                    })}
                    className="w-full btn-secondary text-sm"
                  >
                    Clear Form
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AddMeal
