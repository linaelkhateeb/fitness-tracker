import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Save, 
  Dumbbell, 
  Clock, 
  Flame, 
  Calendar,
  Plus,
  X
} from 'lucide-react'
import { useData } from '../../context/DataContext'
import { showToast } from '../../components/ui/ToastContainer'

const EditWorkout = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { workouts, updateWorkout } = useData()
  
  const [workout, setWorkout] = useState({
    name: '',
    category: 'strength',
    duration: '',
    calories: '',
    difficulty: 'intermediate',
    notes: '',
    exercises: []
  })
  
  const [currentExercise, setCurrentExercise] = useState({
    name: '',
    sets: '',
    reps: '',
    weight: ''
  })
  
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [isFound, setIsFound] = useState(true)

  const categories = [
    { value: 'cardio', label: 'Cardio' },
    { value: 'strength', label: 'Strength Training' },
    { value: 'flexibility', label: 'Flexibility' },
    { value: 'sports', label: 'Sports' },
    { value: 'other', label: 'Other' }
  ]

  const difficulties = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ]

  useEffect(() => {
    const foundWorkout = workouts.find(w => w.id === parseInt(id))
    if (foundWorkout) {
      setWorkout({
        name: foundWorkout.name || '',
        category: foundWorkout.category || 'strength',
        duration: foundWorkout.duration?.toString() || '',
        calories: foundWorkout.calories?.toString() || '',
        difficulty: foundWorkout.difficulty || 'intermediate',
        notes: foundWorkout.notes || '',
        exercises: foundWorkout.exercises || []
      })
    } else {
      setIsFound(false)
    }
  }, [id, workouts])

  const handleChange = (e) => {
    const { name, value } = e.target
    setWorkout(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleExerciseChange = (e) => {
    const { name, value } = e.target
    setCurrentExercise(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const addExercise = () => {
    if (currentExercise.name && currentExercise.sets && currentExercise.reps) {
      setWorkout(prev => ({
        ...prev,
        exercises: [...prev.exercises, { ...currentExercise, id: Date.now() }]
      }))
      setCurrentExercise({ name: '', sets: '', reps: '', weight: '' })
    }
  }

  const removeExercise = (id) => {
    setWorkout(prev => ({
      ...prev,
      exercises: prev.exercises.filter(ex => ex.id !== id)
    }))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!workout.name) newErrors.name = 'Workout name is required'
    if (!workout.duration) newErrors.duration = 'Duration is required'
    if (!workout.calories) newErrors.calories = 'Calories is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsLoading(true)
    
    try {
      const workoutData = {
        ...workout,
        duration: parseInt(workout.duration),
        calories: parseInt(workout.calories)
      }
      
      updateWorkout(parseInt(id), workoutData)
      showToast('success', 'Workout updated successfully!')
      navigate('/dashboard/workouts')
    } catch (error) {
      showToast('error', 'Failed to update workout. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isFound) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Dumbbell className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Workout Not Found</h2>
          <p className="text-gray-400 mb-6">The workout you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/dashboard/workouts')}
            className="btn-primary"
          >
            Back to Workouts
          </button>
        </div>
      </div>
    )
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
          onClick={() => navigate('/dashboard/workouts')}
          className="p-2 rounded-lg hover:bg-dark-card transition-colors duration-200"
        >
          <ArrowLeft className="h-5 w-5 text-gray-400" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-white">Edit Workout</h1>
          <p className="text-gray-400">Update your workout session details</p>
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
                <Dumbbell className="h-5 w-5 text-primary-400" />
                <span>Workout Details</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Workout Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Workout Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={workout.name}
                    onChange={handleChange}
                    className={`input-field w-full ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="e.g., Morning Run, Upper Body Workout"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-400">{errors.name}</p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={workout.category}
                    onChange={handleChange}
                    className="input-field w-full"
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Duration (minutes) *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      name="duration"
                      value={workout.duration}
                      onChange={handleChange}
                      className={`input-field pl-10 w-full ${errors.duration ? 'border-red-500' : ''}`}
                      placeholder="30"
                      min="1"
                    />
                  </div>
                  {errors.duration && (
                    <p className="mt-1 text-sm text-red-400">{errors.duration}</p>
                  )}
                </div>

                {/* Calories */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Calories Burned *
                  </label>
                  <div className="relative">
                    <Flame className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      name="calories"
                      value={workout.calories}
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

                {/* Difficulty */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Difficulty
                  </label>
                  <select
                    name="difficulty"
                    value={workout.difficulty}
                    onChange={handleChange}
                    className="input-field w-full"
                  >
                    {difficulties.map(diff => (
                      <option key={diff.value} value={diff.value}>
                        {diff.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Notes
                </label>
                <textarea
                  name="notes"
                  value={workout.notes}
                  onChange={handleChange}
                  rows="4"
                  className="input-field w-full resize-none"
                  placeholder="How did you feel? Any achievements or challenges?"
                />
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
                  <span>Updating Workout...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Save className="h-4 w-4" />
                  <span>Update Workout</span>
                </div>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Exercises Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white mb-6">Exercises</h2>

            {/* Add Exercise Form */}
            <div className="space-y-4 mb-6">
              <input
                type="text"
                name="name"
                value={currentExercise.name}
                onChange={handleExerciseChange}
                className="input-field w-full"
                placeholder="Exercise name"
              />
              
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="number"
                  name="sets"
                  value={currentExercise.sets}
                  onChange={handleExerciseChange}
                  className="input-field"
                  placeholder="Sets"
                  min="1"
                />
                <input
                  type="number"
                  name="reps"
                  value={currentExercise.reps}
                  onChange={handleExerciseChange}
                  className="input-field"
                  placeholder="Reps"
                  min="1"
                />
                <input
                  type="number"
                  name="weight"
                  value={currentExercise.weight}
                  onChange={handleExerciseChange}
                  className="input-field"
                  placeholder="Weight (lbs)"
                  min="0"
                />
              </div>

              <motion.button
                type="button"
                onClick={addExercise}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary w-full"
              >
                <Plus className="h-4 w-4 inline mr-2" />
                Add Exercise
              </motion.button>
            </div>

            {/* Exercise List */}
            <div className="space-y-2">
              {workout.exercises.length > 0 ? (
                workout.exercises.map((exercise) => (
                  <div
                    key={exercise.id}
                    className="p-3 rounded-lg bg-dark-card/50 border border-dark-border"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-medium">{exercise.name}</p>
                        <p className="text-sm text-gray-400">
                          {exercise.sets} sets × {exercise.reps} reps
                          {exercise.weight && ` • ${exercise.weight} lbs`}
                        </p>
                      </div>
                      <button
                        onClick={() => removeExercise(exercise.id)}
                        className="text-red-400 hover:text-red-300 transition-colors duration-200"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400 py-8">
                  No exercises added yet
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default EditWorkout
