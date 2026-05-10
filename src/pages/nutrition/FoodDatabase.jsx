import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Search, 
  Filter, 
  Plus, 
  Apple, 
  Pizza, 
  Salad,
  Coffee,
  Beef,
  Fish,
  Carrot
} from 'lucide-react'

const FoodDatabase = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedFood, setSelectedFood] = useState(null)

  // Mock food database
  const foodCategories = [
    { value: 'all', label: 'All Foods' },
    { value: 'fruits', label: 'Fruits' },
    { value: 'vegetables', label: 'Vegetables' },
    { value: 'proteins', label: 'Proteins' },
    { value: 'dairy', label: 'Dairy' },
    { value: 'grains', label: 'Grains' },
    { value: 'snacks', label: 'Snacks' }
  ]

  const foodDatabase = [
    // Fruits
    { id: 1, name: 'Apple', category: 'fruits', calories: 52, protein: 0.3, carbs: 14, fats: 0.2 },
    { id: 2, name: 'Banana', category: 'fruits', calories: 89, protein: 1.1, carbs: 23, fats: 0.3 },
    { id: 3, name: 'Orange', category: 'fruits', calories: 47, protein: 0.9, carbs: 11, fats: 0.1 },
    { id: 4, name: 'Strawberries', category: 'fruits', calories: 32, protein: 0.7, carbs: 7.7, fats: 0.3 },
    
    // Vegetables
    { id: 5, name: 'Broccoli', category: 'vegetables', calories: 34, protein: 2.8, carbs: 7, fats: 0.4 },
    { id: 6, name: 'Carrot', category: 'vegetables', calories: 41, protein: 0.9, carbs: 10, fats: 0.2 },
    { id: 7, name: 'Spinach', category: 'vegetables', calories: 23, protein: 2.9, carbs: 3.6, fats: 0.4 },
    
    // Proteins
    { id: 8, name: 'Chicken Breast', category: 'proteins', calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    { id: 9, name: 'Salmon', category: 'proteins', calories: 208, protein: 20, carbs: 0, fats: 13 },
    { id: 10, name: 'Eggs', category: 'proteins', calories: 155, protein: 13, carbs: 1.1, fats: 11 },
    
    // Dairy
    { id: 11, name: 'Milk', category: 'dairy', calories: 42, protein: 3.4, carbs: 5, fats: 1 },
    { id: 12, name: 'Greek Yogurt', category: 'dairy', calories: 59, protein: 10, carbs: 3.6, fats: 0.7 },
    
    // Grains
    { id: 13, name: 'Brown Rice', category: 'grains', calories: 216, protein: 4.5, carbs: 45, fats: 1.8 },
    { id: 14, name: 'Whole Wheat Bread', category: 'grains', calories: 247, protein: 13, carbs: 41, fats: 3.4 },
    
    // Snacks
    { id: 15, name: 'Almonds', category: 'snacks', calories: 164, protein: 6, carbs: 6, fats: 14 },
    { id: 16, name: 'Dark Chocolate', category: 'snacks', calories: 155, protein: 1.4, carbs: 17, fats: 8.8 }
  ]

  const filteredFoods = foodDatabase.filter(food => {
    const matchesSearch = food.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'fruits': return Apple
      case 'vegetables': return Carrot
      case 'proteins': return Beef
      case 'dairy': return Coffee
      case 'grains': return Salad
      case 'snacks': return Pizza
      default: return Apple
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
          <h1 className="text-3xl font-bold text-white mb-2">Food Database</h1>
          <p className="text-gray-400">
            Search and browse our nutrition database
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
                placeholder="Search foods..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="lg:w-48">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field"
            >
              {foodCategories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-400">{foodDatabase.length}</div>
            <div className="text-sm text-gray-400">Total Foods</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">
              {filteredFoods.reduce((sum, food) => sum + food.calories, 0) / filteredFoods.length}
            </div>
            <div className="text-sm text-gray-400">Avg Calories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">
              {Math.round(filteredFoods.reduce((sum, food) => sum + food.protein, 0) / filteredFoods.length)}g
            </div>
            <div className="text-sm text-gray-400">Avg Protein</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-400">
              {Math.round(filteredFoods.reduce((sum, food) => sum + food.carbs, 0) / filteredFoods.length)}g
            </div>
            <div className="text-sm text-gray-400">Avg Carbs</div>
          </div>
        </div>
      </motion.div>

      {/* Food Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredFoods.map((food, index) => (
          <motion.div
            key={food.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => setSelectedFood(food)}
            className="stat-card cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                food.category === 'fruits' ? 'bg-red-500/10 text-red-400' :
                food.category === 'vegetables' ? 'bg-green-500/10 text-green-400' :
                food.category === 'proteins' ? 'bg-blue-500/10 text-blue-400' :
                food.category === 'dairy' ? 'bg-yellow-500/10 text-yellow-400' :
                food.category === 'grains' ? 'bg-orange-500/10 text-orange-400' :
                'bg-purple-500/10 text-purple-400'
              }`}>
                {food.category}
              </div>
              <div className="text-2xl font-bold text-white">{food.calories}</div>
            </div>

            <h3 className="text-xl font-semibold text-white mb-2">{food.name}</h3>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-sm text-gray-400">Protein</div>
                <div className="text-lg font-bold text-blue-400">{food.protein}g</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400">Carbs</div>
                <div className="text-lg font-bold text-orange-400">{food.carbs}g</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400">Fats</div>
                <div className="text-lg font-bold text-yellow-400">{food.fats}g</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-400">
              <span>Per 100g</span>
              <span className="text-white font-medium">{Math.round(food.calories * 100 / (food.protein * 4 + food.carbs * 4 + food.fats * 9))} kcal</span>
            </div>

            <div className="flex space-x-2 mt-4">
              <button className="flex-1 btn-primary text-sm py-2">
                Add to Meal
              </button>
              <button className="btn-secondary text-sm py-2">
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Food Details Modal */}
      {selectedFood && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedFood(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="glass-card p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-white">{selectedFood.name}</h3>
              <button
                onClick={() => setSelectedFood(null)}
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <div className="text-sm text-gray-400 mb-2">Serving Size</div>
                <div className="text-lg font-bold text-white">100g</div>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-2">Calories</div>
                <div className="text-lg font-bold text-orange-400">{selectedFood.calories} kcal</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-sm text-gray-400">Protein</div>
                <div className="text-lg font-bold text-blue-400">{selectedFood.protein}g</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400">Carbs</div>
                <div className="text-lg font-bold text-orange-400">{selectedFood.carbs}g</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-gray-400">Fats</div>
                <div className="text-lg font-bold text-yellow-400">{selectedFood.fats}g</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm text-gray-400">
                <strong>Vitamin A:</strong> {Math.round(Math.random() * 100)}% DV
              </div>
              <div className="text-sm text-gray-400">
                <strong>Vitamin C:</strong> {Math.round(Math.random() * 100)}% DV
              </div>
              <div className="text-sm text-gray-400">
                <strong>Iron:</strong> {Math.round(Math.random() * 100)}% DV
              </div>
              <div className="text-sm text-gray-400">
                <strong>Calcium:</strong> {Math.round(Math.random() * 100)}% DV
              </div>
            </div>

            <div className="flex space-x-2 mt-6">
              <button className="flex-1 btn-primary">
                Add to Today's Meal
              </button>
              <button className="btn-secondary">
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default FoodDatabase
