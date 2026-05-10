import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Plus, 
  Target, 
  Flame, 
  TrendingUp,
  Utensils,
  Apple,
  Coffee,
  Pizza,
  Salad,
  Clock
} from 'lucide-react'
import { useData } from '../../context/DataContext'
import StatCard from '../../components/ui/StatCard'
import ProgressCard from '../../components/ui/ProgressCard'

const MealDashboard = () => {
  const { meals, getTodayStats } = useData()
  const [todayStats, setTodayStats] = useState({})
  const [dailyGoal, setDailyGoal] = useState(2000)

  useEffect(() => {
    const stats = getTodayStats()
    setTodayStats(stats)
  }, [getTodayStats, meals])

  const recentMeals = meals.slice(0, 5)

  const getMealIcon = (category) => {
    switch (category) {
      case 'breakfast': return Coffee
      case 'lunch': return Pizza
      case 'dinner': return Utensils
      case 'snack': return Apple
      default: return Salad
    }
  }

  const getMealColor = (category) => {
    switch (category) {
      case 'breakfast': return 'text-yellow-400 bg-yellow-500/10'
      case 'lunch': return 'text-blue-400 bg-blue-500/10'
      case 'dinner': return 'text-purple-400 bg-purple-500/10'
      case 'snack': return 'text-green-400 bg-green-500/10'
      default: return 'text-gray-400 bg-gray-500/10'
    }
  }

  const macroTotals = recentMeals.reduce((acc, meal) => {
    acc.calories += meal.calories || 0
    acc.protein += meal.protein || 0
    acc.carbs += meal.carbs || 0
    acc.fats += meal.fats || 0
    return acc
  }, { calories: 0, protein: 0, carbs: 0, fats: 0 })

  const macroPercentages = {
    protein: macroTotals.calories > 0 ? Math.round((macroTotals.protein * 4 / macroTotals.calories) * 100) : 0,
    carbs: macroTotals.calories > 0 ? Math.round((macroTotals.carbs * 4 / macroTotals.calories) * 100) : 0,
    fats: macroTotals.calories > 0 ? Math.round((macroTotals.fats * 9 / macroTotals.calories) * 100) : 0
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
          <h1 className="text-3xl font-bold text-white mb-2">Nutrition</h1>
          <p className="text-gray-400">
            Track your meals and monitor your nutritional intake
          </p>
        </div>
        <Link
          to="/dashboard/nutrition/add"
          className="btn-primary inline-flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4" />
          <span>Add Meal</span>
        </Link>
      </motion.div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatCard
            title="Today's Meals"
            value={todayStats.meals || 0}
            icon={Utensils}
            color="primary"
            change={todayStats.meals > 0 ? 'Logged' : 'None yet'}
            changeType={todayStats.meals > 0 ? 'increase' : 'neutral'}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <StatCard
            title="Calories Consumed"
            value={todayStats.caloriesConsumed || 0}
            icon={Flame}
            color="orange"
            change={`${todayStats.caloriesConsumed || 0} kcal`}
            changeType={todayStats.caloriesConsumed > 0 ? 'increase' : 'neutral'}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <StatCard
            title="Daily Goal"
            value={dailyGoal}
            icon={Target}
            color="accent"
            change={`${Math.round((todayStats.caloriesConsumed || 0) / dailyGoal * 100)}%`}
            changeType={(todayStats.caloriesConsumed || 0) > dailyGoal ? 'warning' : 'neutral'}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <StatCard
            title="Remaining"
            value={Math.max(0, dailyGoal - (todayStats.caloriesConsumed || 0))}
            icon={TrendingUp}
            color={dailyGoal - (todayStats.caloriesConsumed || 0) > 0 ? 'success' : 'warning'}
            change="kcal left"
            changeType={dailyGoal - (todayStats.caloriesConsumed || 0) > 0 ? 'increase' : 'decrease'}
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily Calorie Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2"
        >
          <ProgressCard
            title="Daily Calorie Goal"
            current={todayStats.caloriesConsumed || 0}
            target={dailyGoal}
            unit=" kcal"
            color="primary"
            icon={Flame}
          />
        </motion.div>

        {/* Macronutrients */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="stat-card"
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <Target className="h-5 w-5 text-primary-400" />
            <span>Macronutrients</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Protein</span>
                <span className="text-white">{macroTotals.protein}g ({macroPercentages.protein}%)</span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-2">
                <div
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${macroPercentages.protein}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Carbs</span>
                <span className="text-white">{macroTotals.carbs}g ({macroPercentages.carbs}%)</span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-2">
                <div
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${macroPercentages.carbs}%` }}
                ></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">Fats</span>
                <span className="text-white">{macroTotals.fats}g ({macroPercentages.fats}%)</span>
              </div>
              <div className="w-full bg-dark-border rounded-full h-2">
                <div
                  className="h-full bg-yellow-500 rounded-full"
                  style={{ width: `${macroPercentages.fats}%` }}
                ></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Recent Meals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
            <Clock className="h-5 w-5 text-primary-400" />
            <span>Recent Meals</span>
          </h2>
          <Link
            to="/dashboard/nutrition/details"
            className="text-sm text-primary-400 hover:text-primary-300 transition-colors duration-200"
          >
            View All
          </Link>
        </div>
        
        <div className="space-y-4">
          {recentMeals.length > 0 ? (
            recentMeals.map((meal, index) => {
              const Icon = getMealIcon(meal.category)
              return (
                <motion.div
                  key={meal.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-center justify-between p-4 rounded-lg bg-dark-card/50 hover:bg-dark-card/70 transition-colors duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${getMealColor(meal.category)}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{meal.name}</p>
                      <p className="text-sm text-gray-400">
                        {meal.category} • {new Date(meal.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-medium">{meal.calories} kcal</p>
                    <p className="text-xs text-gray-400">
                      P: {meal.protein || 0}g • C: {meal.carbs || 0}g • F: {meal.fats || 0}g
                    </p>
                  </div>
                </motion.div>
              )
            })
          ) : (
            <div className="text-center py-8">
              <Utensils className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No meals logged yet</h3>
              <p className="text-gray-400 mb-6">
                Start tracking your nutrition by adding your first meal
              </p>
              <Link
                to="/dashboard/nutrition/add"
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Your First Meal</span>
              </Link>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default MealDashboard
