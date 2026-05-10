import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  Plus, 
  Dumbbell, 
  Heart,
  TrendingUp,
  Zap,
  Target,
  Clock,
  Flame,
  ChevronDown
} from 'lucide-react'
import { useData } from '../../context/DataContext'

const ExerciseLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedMuscle, setSelectedMuscle] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  // Mock exercise data
  const exercises = [
    {
      id: 1,
      name: 'Bench Press',
      category: 'strength',
      muscleGroup: 'chest',
      difficulty: 'intermediate',
      equipment: 'barbell',
      description: 'Compound exercise targeting chest, shoulders, and triceps',
      instructions: 'Lie on bench, grip bar slightly wider than shoulders, lower to chest, press up',
      muscles: ['Chest', 'Shoulders', 'Triceps'],
      caloriesPerMinute: 8
    },
    {
      id: 2,
      name: 'Squats',
      category: 'strength',
      muscleGroup: 'legs',
      difficulty: 'beginner',
      equipment: 'bodyweight',
      description: 'Fundamental lower body exercise for quads, glutes, and hamstrings',
      instructions: 'Stand with feet shoulder-width apart, lower hips until thighs parallel to floor',
      muscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
      caloriesPerMinute: 10
    },
    {
      id: 3,
      name: 'Running',
      category: 'cardio',
      muscleGroup: 'full',
      difficulty: 'beginner',
      equipment: 'none',
      description: 'Cardiovascular exercise that improves endurance and burns calories',
      instructions: 'Maintain steady pace, focus on breathing and proper form',
      muscles: ['Full Body', 'Core', 'Legs'],
      caloriesPerMinute: 12
    },
    {
      id: 4,
      name: 'Deadlifts',
      category: 'strength',
      muscleGroup: 'back',
      difficulty: 'advanced',
      equipment: 'barbell',
      description: 'Full body compound exercise focusing on posterior chain',
      instructions: 'Bend at hips, grip bar, keep back straight, drive through heels',
      muscles: ['Back', 'Glutes', 'Hamstrings', 'Core'],
      caloriesPerMinute: 9
    },
    {
      id: 5,
      name: 'Push-ups',
      category: 'strength',
      muscleGroup: 'chest',
      difficulty: 'beginner',
      equipment: 'bodyweight',
      description: 'Bodyweight exercise for chest, shoulders, and triceps',
      instructions: 'Start in plank position, lower body, push up to starting position',
      muscles: ['Chest', 'Shoulders', 'Triceps', 'Core'],
      caloriesPerMinute: 7
    },
    {
      id: 6,
      name: 'Pull-ups',
      category: 'strength',
      muscleGroup: 'back',
      difficulty: 'intermediate',
      equipment: 'pull-up bar',
      description: 'Upper body exercise for back and biceps',
      instructions: 'Grip bar, pull body up until chin clears bar, lower with control',
      muscles: ['Back', 'Biceps', 'Forearms'],
      caloriesPerMinute: 8
    },
    {
      id: 7,
      name: 'Plank',
      category: 'flexibility',
      muscleGroup: 'core',
      difficulty: 'beginner',
      equipment: 'bodyweight',
      description: 'Core strengthening isometric exercise',
      instructions: 'Hold push-up position with straight body, engage core',
      muscles: ['Core', 'Shoulders', 'Back'],
      caloriesPerMinute: 5
    },
    {
      id: 8,
      name: 'Lunges',
      category: 'strength',
      muscleGroup: 'legs',
      difficulty: 'beginner',
      equipment: 'bodyweight',
      description: 'Unilateral leg exercise for balance and strength',
      instructions: 'Step forward, lower back knee toward ground, push back to start',
      muscles: ['Quadriceps', 'Glutes', 'Hamstrings'],
      caloriesPerMinute: 6
    }
  ]

  const categories = [
    { value: 'all', label: 'All Exercises' },
    { value: 'strength', label: 'Strength' },
    { value: 'cardio', label: 'Cardio' },
    { value: 'flexibility', label: 'Flexibility' },
    { value: 'sports', label: 'Sports' }
  ]

  const muscleGroups = [
    { value: 'all', label: 'All Muscles' },
    { value: 'chest', label: 'Chest' },
    { value: 'back', label: 'Back' },
    { value: 'legs', label: 'Legs' },
    { value: 'shoulders', label: 'Shoulders' },
    { value: 'arms', label: 'Arms' },
    { value: 'core', label: 'Core' },
    { value: 'full', label: 'Full Body' }
  ]

  const [filteredExercises, setFilteredExercises] = useState(exercises)

  useEffect(() => {
    let filtered = exercises

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(exercise =>
        exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exercise.muscles.some(muscle => 
          muscle.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(exercise => exercise.category === selectedCategory)
    }

    // Filter by muscle group
    if (selectedMuscle !== 'all') {
      filtered = filtered.filter(exercise => exercise.muscleGroup === selectedMuscle)
    }

    setFilteredExercises(filtered)
  }, [searchTerm, selectedCategory, selectedMuscle])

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

  const getEquipmentIcon = (equipment) => {
    switch (equipment) {
      case 'barbell': return '🏋'
      case 'dumbbell': return '🏋️‍♂️'
      case 'bodyweight': return '🧍'
      case 'pull-up bar': return '🏋️‍♀️'
      default: return '💪'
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
          <h1 className="text-3xl font-bold text-white mb-2">Exercise Library</h1>
          <p className="text-gray-400">
            Browse exercises and add them to your workouts
          </p>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search exercises, muscles, or equipment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>
          </div>

          {/* Filter Toggle */}
          <div className="lg:hidden">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center space-x-2"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Category Filter */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Muscle Group Filter */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <select
              value={selectedMuscle}
              onChange={(e) => setSelectedMuscle(e.target.value)}
              className="input-field"
            >
              {muscleGroups.map(group => (
                <option key={group.value} value={group.value}>
                  {group.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {(selectedCategory !== 'all' || selectedMuscle !== 'all' || searchTerm) && (
          <div className="flex flex-wrap gap-2 mt-4">
            {selectedCategory !== 'all' && (
              <span className="px-3 py-1 rounded-full bg-primary-500/10 text-primary-400 text-sm">
                {selectedCategory}
              </span>
            )}
            {selectedMuscle !== 'all' && (
              <span className="px-3 py-1 rounded-full bg-accent-500/10 text-accent-400 text-sm">
                {selectedMuscle}
              </span>
            )}
            {searchTerm && (
              <span className="px-3 py-1 rounded-full bg-success-500/10 text-success-400 text-sm">
                "{searchTerm}"
              </span>
            )}
          </div>
        )}
      </motion.div>

      {/* Exercise Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExercises.length > 0 ? (
          filteredExercises.map((exercise, index) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="stat-card group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(exercise.category)}`}>
                  {exercise.category}
                </div>
                <div className={`text-xs font-medium ${getDifficultyColor(exercise.difficulty)}`}>
                  {exercise.difficulty}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors duration-200">
                {exercise.name}
              </h3>

              <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                {exercise.description}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                <div className="flex items-center space-x-1">
                  <Target className="h-4 w-4" />
                  <span>{exercise.muscleGroup}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Flame className="h-4 w-4" />
                  <span>{exercise.caloriesPerMinute} cal/min</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <div className="flex items-center space-x-1">
                  <span className="text-lg">{getEquipmentIcon(exercise.equipment)}</span>
                  <span>{exercise.equipment}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>~{Math.round(200 / exercise.caloriesPerMinute)} min</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap gap-1">
                  {exercise.muscles.map((muscle, muscleIndex) => (
                    <span
                      key={muscleIndex}
                      className="px-2 py-1 rounded text-xs bg-dark-border text-gray-300"
                    >
                      {muscle}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2 mt-4">
                <button className="flex-1 btn-primary text-sm py-2">
                  <Plus className="h-4 w-4 inline mr-1" />
                  Add to Workout
                </button>
                <button className="btn-secondary text-sm py-2">
                  View Details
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
            <h3 className="text-xl font-semibold text-white mb-2">No exercises found</h3>
            <p className="text-gray-400 mb-6">
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('all')
                setSelectedMuscle('all')
              }}
              className="btn-secondary"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-6"
      >
        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-primary-500/10">
              <Dumbbell className="h-6 w-6 text-primary-400" />
            </div>
            <span className="text-2xl font-bold text-white">{exercises.length}</span>
          </div>
          <p className="text-sm text-gray-400">Total Exercises</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-blue-500/10">
              <Target className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {exercises.filter(e => e.category === 'strength').length}
            </span>
          </div>
          <p className="text-sm text-gray-400">Strength</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-red-500/10">
              <Heart className="h-6 w-6 text-red-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {exercises.filter(e => e.category === 'cardio').length}
            </span>
          </div>
          <p className="text-sm text-gray-400">Cardio</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-green-500/10">
              <Zap className="h-6 w-6 text-green-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {exercises.filter(e => e.category === 'flexibility').length}
            </span>
          </div>
          <p className="text-sm text-gray-400">Flexibility</p>
        </div>
      </motion.div>
    </div>
  )
}

export default ExerciseLibrary
