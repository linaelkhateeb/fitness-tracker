import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts'
import { useData } from '../../context/DataContext'
import { Target, TrendingUp, Calendar, Flame } from 'lucide-react'

const NutritionDetails = () => {
  const { meals } = useData()
  const [timeRange, setTimeRange] = useState('week')
  const [nutritionData, setNutritionData] = useState({})

  useEffect(() => {
    // Calculate nutrition data
    const todayMeals = meals.filter(meal => {
      const mealDate = new Date(meal.createdAt)
      const now = new Date()
      const daysDiff = Math.floor((now - mealDate) / (1000 * 60 * 60 * 24))
      
      if (timeRange === 'week') return daysDiff <= 7
      if (timeRange === 'month') return daysDiff <= 30
      if (timeRange === 'quarter') return daysDiff <= 90
      return false
    })

    const totals = todayMeals.reduce((acc, meal) => {
      acc.calories += meal.calories || 0
      acc.protein += meal.protein || 0
      acc.carbs += meal.carbs || 0
      acc.fats += meal.fats || 0
      return acc
    }, { calories: 0, protein: 0, carbs: 0, fats: 0 })

    const macroPercentages = {
      protein: totals.calories > 0 ? Math.round((totals.protein * 4 / totals.calories) * 100) : 0,
      carbs: totals.calories > 0 ? Math.round((totals.carbs * 4 / totals.calories) * 100) : 0,
      fats: totals.calories > 0 ? Math.round((totals.fats * 9 / totals.calories) * 100) : 0
    }

    // Generate daily data for charts
    const dailyData = []
    const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toLocaleDateString('en', { month: 'short', day: 'numeric' })
      
      const dayMeals = todayMeals.filter(meal => 
        new Date(meal.createdAt).toDateString() === date.toDateString()
      )
      
      const dayTotals = dayMeals.reduce((acc, meal) => {
        acc.calories += meal.calories || 0
        acc.protein += meal.protein || 0
        acc.carbs += meal.carbs || 0
        acc.fats += meal.fats || 0
        return acc
      }, { calories: 0, protein: 0, carbs: 0, fats: 0 })

      dailyData.push({
        date: dateStr,
        calories: dayTotals.calories,
        protein: dayTotals.protein,
        carbs: dayTotals.carbs,
        fats: dayTotals.fats
      })
    }

    setNutritionData({
      totals,
      macroPercentages,
      dailyData,
      averageDailyCalories: Math.round(totals.calories / Math.min(days, todayMeals.length || 1))
    })
  }, [meals, timeRange])

  const macroData = [
    { name: 'Protein', value: nutritionData.macroPercentages?.protein || 0, color: '#10b981' },
    { name: 'Carbs', value: nutritionData.macroPercentages?.carbs || 0, color: '#3b82f6' },
    { name: 'Fats', value: nutritionData.macroPercentages?.fats || 0, color: '#f59e0b' }
  ]

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-dark-border">
          <p className="text-sm text-gray-300 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}g
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  const CalorieTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-dark-border">
          <p className="text-sm text-gray-300 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm text-white">
              {entry.name}: {entry.value} kcal
            </p>
          ))}
        </div>
      )
    }
    return null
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
          <h1 className="text-3xl font-bold text-white mb-2">Nutrition Analytics</h1>
          <p className="text-gray-400">
            Detailed breakdown of your nutritional intake
          </p>
        </div>
        
        <div className="flex space-x-2 mt-4 sm:mt-0">
          {[
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
            { value: 'quarter', label: 'Quarter' }
          ].map((range) => (
            <button
              key={range.value}
              onClick={() => setTimeRange(range.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                timeRange === range.value
                  ? 'bg-primary-500 text-white'
                  : 'bg-dark-card border border-dark-border text-gray-300 hover:border-primary-500'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-primary-500/10">
              <Flame className="h-6 w-6 text-primary-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {nutritionData.totals?.calories || 0}
            </span>
          </div>
          <p className="text-sm text-gray-400">Total Calories</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-green-500/10">
              <Target className="h-6 w-6 text-green-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {nutritionData.totals?.protein || 0}g
            </span>
          </div>
          <p className="text-sm text-gray-400">Total Protein</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-blue-500/10">
              <Target className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {nutritionData.totals?.carbs || 0}g
            </span>
          </div>
          <p className="text-sm text-gray-400">Total Carbs</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-yellow-500/10">
              <Target className="h-6 w-6 text-yellow-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {nutritionData.totals?.fats || 0}g
            </span>
          </div>
          <p className="text-sm text-gray-400">Total Fats</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Macro Distribution Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Macro Distribution</h2>
            <Target className="h-5 w-5 text-primary-400" />
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={macroData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {macroData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          
          <div className="flex justify-center space-x-6 mt-4">
            {macroData.map((macro) => (
              <div key={macro.name} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: macro.color }}
                ></div>
                <span className="text-sm text-gray-300">
                  {macro.name}: {macro.value}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Daily Calorie Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">Daily Calorie Trend</h2>
            <TrendingUp className="h-5 w-5 text-primary-400" />
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={nutritionData.dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="date" 
                stroke="#9ca3af"
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <YAxis 
                stroke="#9ca3af"
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <Tooltip content={<CalorieTooltip />} />
              <Line 
                type="monotone" 
                dataKey="calories" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ fill: '#10b981', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Macro Breakdown Bar Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="stat-card"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Macro Breakdown Over Time</h2>
          <Calendar className="h-5 w-5 text-primary-400" />
        </div>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={nutritionData.dailyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="date" 
              stroke="#9ca3af"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis 
              stroke="#9ca3af"
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="protein" stackId="a" fill="#10b981" />
            <Bar dataKey="carbs" stackId="a" fill="#3b82f6" />
            <Bar dataKey="fats" stackId="a" fill="#f59e0b" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Nutrition Goals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="stat-card"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Daily Averages</h2>
          <Target className="h-5 w-5 text-primary-400" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-white mb-4">Calorie Intake</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Daily Average</span>
                <span className="text-white font-medium">
                  {nutritionData.averageDailyCalories || 0} kcal
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Recommended</span>
                <span className="text-primary-400 font-medium">2000 kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Difference</span>
                <span className={`font-medium ${
                  (nutritionData.averageDailyCalories || 0) > 2000 ? 'text-red-400' : 'text-green-400'
                }`}>
                  {(nutritionData.averageDailyCalories || 0) - 2000 > 0 ? '+' : ''}
                  {Math.abs((nutritionData.averageDailyCalories || 0) - 2000)} kcal
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-white mb-4">Macro Ratios</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Protein</span>
                <span className="text-white font-medium">
                  {Math.round((nutritionData.totals?.protein || 0) / Math.max(nutritionData.totals?.calories || 1) * 100)}% of calories
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Carbs</span>
                <span className="text-white font-medium">
                  {Math.round((nutritionData.totals?.carbs || 0) / Math.max(nutritionData.totals?.calories || 1) * 100)}% of calories
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Fats</span>
                <span className="text-white font-medium">
                  {Math.round((nutritionData.totals?.fats || 0) / Math.max(nutritionData.totals?.calories || 1) * 100)}% of calories
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default NutritionDetails
