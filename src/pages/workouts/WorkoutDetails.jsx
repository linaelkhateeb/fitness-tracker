import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  Calendar, 
  Clock, 
  Flame, 
  Target,
  Dumbbell,
  TrendingUp,
  Play
} from 'lucide-react'
import { useData } from '../../context/DataContext'
import { showToast } from '../../components/ui/ToastContainer'

const WorkoutDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { workouts, deleteWorkout } = useData()
  const [workout, setWorkout] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const foundWorkout = workouts.find(w => w.id === parseInt(id))
    setWorkout(foundWorkout)
    setIsLoading(false)
  }, [id, workouts])

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this workout?')) {
      deleteWorkout(parseInt(id))
      showToast('success', 'Workout deleted successfully')
      navigate('/dashboard/workouts')
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'cardio': return 'text-red-400 bg-red-500/10'
      case 'strength': return 'text-blue-400 bg-blue-500/10'
      case 'flexibility': return 'text-green-400 bg-green-500/10'
      case 'sports': return 'text-yellow-400 bg-yellow-500/10'
      default: return 'text-purple-400 bg-purple-500/10'
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-400'
      case 'intermediate': return 'text-yellow-400'
      case 'advanced': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading workout details...</p>
        </div>
      </div>
    )
  }

  if (!workout) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Dumbbell className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Workout Not Found</h2>
          <p className="text-gray-400 mb-6">The workout you're looking for doesn't exist.</p>
          <Link
            to="/dashboard/workouts"
            className="btn-primary"
          >
            Back to Workouts
          </Link>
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
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/dashboard/workouts')}
            className="p-2 rounded-lg hover:bg-dark-card transition-colors duration-200"
          >
            <ArrowLeft className="h-5 w-5 text-gray-400" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-white">{workout.name}</h1>
            <p className="text-gray-400">Workout Details</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Link
            to={`/dashboard/workouts/edit/${workout.id}`}
            className="btn-secondary inline-flex items-center space-x-2"
          >
            <Edit className="h-4 w-4" />
            <span>Edit</span>
          </Link>
          <button
            onClick={handleDelete}
            className="btn-secondary inline-flex items-center space-x-2 text-red-400 hover:text-red-300"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          {/* Workout Info */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
              <Dumbbell className="h-5 w-5 text-primary-400" />
              <span>Workout Information</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-400">Date</p>
                  <p className="text-white font-medium">
                    {new Date(workout.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-400">Duration</p>
                  <p className="text-white font-medium">{workout.duration || 0} minutes</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Flame className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-400">Calories Burned</p>
                  <p className="text-white font-medium">{workout.calories || 0} kcal</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Target className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-400">Difficulty</p>
                  <p className={`font-medium ${getDifficultyColor(workout.difficulty)}`}>
                    {workout.difficulty || 'Beginner'}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 mb-6">
              <span className="text-sm text-gray-400">Category:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(workout.category)}`}>
                {workout.category || 'General'}
              </span>
            </div>

            {workout.notes && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Notes</h3>
                <p className="text-gray-300 leading-relaxed">{workout.notes}</p>
              </div>
            )}
          </div>

          {/* Exercises */}
          {workout.exercises && workout.exercises.length > 0 && (
            <div className="glass-card p-6">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
                <Target className="h-5 w-5 text-primary-400" />
                <span>Exercises</span>
              </h2>
              
              <div className="space-y-4">
                {workout.exercises.map((exercise, index) => (
                  <motion.div
                    key={exercise.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="p-4 rounded-lg bg-dark-card/50 border border-dark-border"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-lg font-medium text-white mb-2">
                          {index + 1}. {exercise.name}
                        </h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span>{exercise.sets} sets</span>
                          <span>•</span>
                          <span>{exercise.reps} reps</span>
                          {exercise.weight && (
                            <>
                              <span>•</span>
                              <span>{exercise.weight} lbs</span>
                            </>
                          )}
                        </div>
                      </div>
                      <button className="p-2 rounded-lg hover:bg-dark-border transition-colors duration-200">
                        <Play className="h-4 w-4 text-primary-400" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Stats Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {/* Quick Stats */}
          <div className="stat-card">
            <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Duration</span>
                <span className="text-white font-medium">{workout.duration || 0} min</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-400">Calories Burned</span>
                <span className="text-white font-medium">{workout.calories || 0} kcal</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-400">Exercises</span>
                <span className="text-white font-medium">
                  {workout.exercises ? workout.exercises.length : 0}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-400">Total Sets</span>
                <span className="text-white font-medium">
                  {workout.exercises 
                    ? workout.exercises.reduce((sum, ex) => sum + (parseInt(ex.sets) || 0), 0)
                    : 0
                  }
                </span>
              </div>
            </div>
          </div>

          {/* Performance */}
          <div className="stat-card">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary-400" />
              <span>Performance</span>
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Intensity</span>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`w-2 h-2 rounded-full ${
                        level <= 3 ? 'bg-primary-500' : 'bg-dark-border'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Difficulty</span>
                <span className={`text-sm font-medium ${getDifficultyColor(workout.difficulty)}`}>
                  {workout.difficulty || 'Beginner'}
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Category</span>
                <span className={`text-sm font-medium ${getCategoryColor(workout.category)}`}>
                  {workout.category || 'General'}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="stat-card">
            <h3 className="text-lg font-semibold text-white mb-4">Actions</h3>
            
            <div className="space-y-3">
              <Link
                to={`/dashboard/workouts/edit/${workout.id}`}
                className="w-full btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <Edit className="h-4 w-4" />
                <span>Edit Workout</span>
              </Link>
              
              <button className="w-full btn-secondary inline-flex items-center justify-center space-x-2">
                <Play className="h-4 w-4" />
                <span>Start Similar Workout</span>
              </button>
              
              <button className="w-full btn-secondary inline-flex items-center justify-center space-x-2">
                <Target className="h-4 w-4" />
                <span>Add to Favorites</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default WorkoutDetails
