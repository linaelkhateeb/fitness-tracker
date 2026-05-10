import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  Flame, 
  TrendingUp,
  Dumbbell,
  Heart,
  Zap
} from 'lucide-react'
import { useData } from '../../context/DataContext'
import { showToast } from '../../components/ui/ToastContainer'

const WorkoutList = () => {
  const { workouts, deleteWorkout } = useData()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filteredWorkouts, setFilteredWorkouts] = useState(workouts)

  const categories = [
    { value: 'all', label: 'All Workouts', icon: Dumbbell },
    { value: 'cardio', label: 'Cardio', icon: Heart },
    { value: 'strength', label: 'Strength', icon: TrendingUp },
    { value: 'flexibility', label: 'Flexibility', icon: Zap },
    { value: 'sports', label: 'Sports', icon: Flame }
  ]

  useEffect(() => {
    let filtered = workouts

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(workout =>
        workout.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        workout.category?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by category
    if (filterCategory !== 'all') {
      filtered = filtered.filter(workout => workout.category === filterCategory)
    }

    setFilteredWorkouts(filtered)
  }, [searchTerm, filterCategory, workouts])

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this workout?')) {
      deleteWorkout(id)
      showToast('success', 'Workout deleted successfully')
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Workouts</h1>
          <p className="text-gray-400">
            Track and manage your fitness routines
          </p>
        </div>
        <Link
          to="/dashboard/workouts/add"
          className="btn-primary inline-flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4" />
          <span>Add Workout</span>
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
              <Dumbbell className="h-6 w-6 text-primary-400" />
            </div>
            <span className="text-2xl font-bold text-white">{workouts.length}</span>
          </div>
          <p className="text-sm text-gray-400">Total Workouts</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-orange-500/10">
              <Flame className="h-6 w-6 text-orange-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {workouts.reduce((sum, w) => sum + (w.calories || 0), 0)}
            </span>
          </div>
          <p className="text-sm text-gray-400">Calories Burned</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-blue-500/10">
              <Clock className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {workouts.reduce((sum, w) => sum + (w.duration || 0), 0)} min
            </span>
          </div>
          <p className="text-sm text-gray-400">Total Duration</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-green-500/10">
              <TrendingUp className="h-6 w-6 text-green-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {workouts.filter(w => new Date(w.createdAt).toDateString() === new Date().toDateString()).length}
            </span>
          </div>
          <p className="text-sm text-gray-400">Today's Workouts</p>
        </motion.div>
      </div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search workouts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <motion.button
                  key={category.value}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilterCategory(category.value)}
                  className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all duration-200 ${
                    filterCategory === category.value
                      ? 'bg-primary-500 text-white'
                      : 'bg-dark-card border border-dark-border text-gray-300 hover:border-primary-500'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{category.label}</span>
                </motion.button>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Workout List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWorkouts.length > 0 ? (
          filteredWorkouts.map((workout, index) => (
            <motion.div
              key={workout.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="stat-card group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(workout.category)}`}>
                  {workout.category || 'General'}
                </div>
                <div className={`text-xs font-medium ${getDifficultyColor(workout.difficulty)}`}>
                  {workout.difficulty || 'Beginner'}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors duration-200">
                {workout.name}
              </h3>

              <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                {workout.notes || 'No description available'}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{workout.duration || 0} min</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Flame className="h-4 w-4" />
                  <span>{workout.calories || 0} kcal</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(workout.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <Link
                  to={`/dashboard/workouts/${workout.id}`}
                  className="flex-1 btn-primary text-sm py-2"
                >
                  View Details
                </Link>
                <Link
                  to={`/dashboard/workouts/edit/${workout.id}`}
                  className="btn-secondary text-sm py-2 px-3"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(workout.id)}
                  className="btn-secondary text-sm py-2 px-3 text-red-400 hover:text-red-300"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full text-center py-12"
          >
            <Dumbbell className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No workouts found</h3>
            <p className="text-gray-400 mb-6">
              {searchTerm || filterCategory !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Start by adding your first workout'}
            </p>
            <Link
              to="/dashboard/workouts/add"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add Your First Workout</span>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default WorkoutList
