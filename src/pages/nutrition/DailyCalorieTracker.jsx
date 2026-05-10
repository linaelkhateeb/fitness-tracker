import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts'
import { useData } from '../../context/DataContext'
import { 
  Flame, 
  TrendingUp, 
  Calendar, 
  Target,
  Plus,
  Activity
} from 'lucide-react'

const DailyCalorieTracker = () => {
  const { meals } = useData()
  const [timeRange, setTimeRange] = useState('week')
  const [dailyData, setDailyData] = useState([])
  const [weeklyGoal, setWeeklyGoal] = useState(2000)
  const [showAddMeal, setShowAddMeal] = useState(false)

  useEffect(() => {
    const generateDailyData = () => {
      const data = []
      const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90
      
      for (let i = days - 1; i >= 0; i--) {
        const date = new Date()
        date.setDate(date.getDate() - i)
        const dateStr = date.toLocaleDateString('en', { month: 'short', day: 'numeric' })
        
        // Generate realistic calorie data
        const targetCalories = weeklyGoal
        const actualCalories = Math.floor(targetCalories + (Math.random() - 0.5) * 800)
        const caloriesBurned = Math.floor(Math.random() * 300) + 150
        const netCalories = actualCalories - caloriesBurned
        
        data.push({
          date: dateStr,
          target: targetCalories,
          actual: actualCalories,
          burned: caloriesBurned,
          net: netCalories,
          meals: Math.floor(Math.random() * 4) + 1
        })
      }
      
      return data
    }

    setDailyData(generateDailyData())
  }, [timeRange, weeklyGoal])

  const totalConsumed = dailyData.reduce((sum, day) => sum + day.actual, 0)
  const totalBurned = dailyData.reduce((sum, day) => sum + day.burned, 0)
  const averageDaily = dailyData.length > 0 ? Math.round(totalConsumed / dailyData.length) : 0
  const goalAchievedDays = dailyData.filter(day => day.actual >= weeklyGoal * 0.9 && day.actual <= weeklyGoal * 1.1).length

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-dark-border">
          <p className="text-sm text-gray-300 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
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
          <h1 className="text-3xl font-bold text-white mb-2">Daily Calorie Tracker</h1>
          <p className="text-gray-400">
            Monitor your daily calorie intake and goals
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
            <span className="text-2xl font-bold text-white">{averageDaily}</span>
          </div>
          <p className="text-sm text-gray-400">Avg Daily Calories</p>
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
            <span className="text-2xl font-bold text-white">{weeklyGoal}</span>
          </div>
          <p className="text-sm text-gray-400">Daily Goal</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-orange-500/10">
              <TrendingUp className="h-6 w-6 text-orange-400" />
            </div>
            <span className="text-2xl font-bold text-white">{goalAchievedDays}</span>
          </div>
          <p className="text-sm text-gray-400">Goal Achieved Days</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-blue-500/10">
              <Activity className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-2xl font-bold text-white">
              {dailyData.reduce((sum, day) => sum + day.meals, 0)}
            </span>
          </div>
          <p className="text-sm text-gray-400">Total Meals</p>
        </motion.div>
      </div>

      {/* Goal Setting */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
          <Target className="h-5 w-5 text-primary-400" />
          <span>Daily Calorie Goal</span>
        </h2>
        
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Daily Calorie Target
            </label>
            <input
              type="number"
              value={weeklyGoal}
              onChange={(e) => setWeeklyGoal(parseInt(e.target.value))}
              className="input-field"
              min="1000"
              max="5000"
              step="50"
            />
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Recommended Range
            </label>
            <div className="text-sm text-gray-400">
              <span className="text-green-400 font-medium">1800-2200 kcal</span>
              <span className="text-gray-500"> (based on your profile)</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Calorie Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-primary-400" />
          <span>Calorie Intake Trend</span>
        </h2>
        
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={dailyData}>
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
            <Area 
              type="monotone" 
              dataKey="actual" 
              stackId="1"
              stroke="#10b981" 
              fill="#10b981" 
              fillOpacity={0.6}
            />
            <Area 
              type="monotone" 
              dataKey="target" 
              stackId="2"
              stroke="#f59e0b" 
              fill="#f59e0b" 
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Net Calories Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
          <TrendingUp className="h-5 w-5 text-primary-400" />
          <span>Net Calories (Consumed - Burned)</span>
        </h2>
        
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={dailyData}>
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
            <Bar dataKey="net" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Daily Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary-400" />
            <span>Daily Breakdown</span>
          </h2>
          
          <motion.button
            onClick={() => setShowAddMeal(!showAddMeal)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-secondary"
          >
            <Plus className="h-4 w-4 inline mr-2" />
            Add Meal
          </motion.button>
        </div>
        
        <div className="space-y-3">
          {dailyData.slice(0, 7).map((day, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="p-4 rounded-lg bg-dark-card/50 border border-dark-border"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-white font-medium">{day.date}</span>
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${
                      day.actual >= weeklyGoal * 0.9 && day.actual <= weeklyGoal * 1.1 
                        ? 'bg-green-500' 
                        : day.actual > weeklyGoal * 1.1 
                        ? 'bg-orange-500' 
                        : 'bg-red-500'
                    }`}></div>
                    <span className="text-sm text-gray-400">
                      {day.actual >= weeklyGoal * 0.9 && day.actual <= weeklyGoal * 1.1 
                        ? 'On Target' 
                        : day.actual > weeklyGoal * 1.1 
                        ? 'Over Goal' 
                        : 'Under Goal'
                      }
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-400">{day.meals} meals</span>
                  <span className="text-sm font-bold text-primary-400">{day.actual} kcal</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center">
                  <div className="text-gray-400">Target</div>
                  <div className="text-orange-400 font-medium">{day.target}</div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Burned</div>
                  <div className="text-red-400 font-medium">{day.burned}</div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400">Net</div>
                  <div className={`font-medium ${
                    day.net > 0 ? 'text-green-400' : 'text-red-400'
                  }`}>{day.net}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-6">Summary</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-white mb-4">Calorie Balance</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Consumed</span>
                <span className="text-green-400 font-medium">{totalConsumed.toLocaleString()} kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Total Burned</span>
                <span className="text-red-400 font-medium">{totalBurned.toLocaleString()} kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Net Balance</span>
                <span className={`font-medium ${
                  (totalConsumed - totalBurned) > 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {(totalConsumed - totalBurned).toLocaleString()} kcal
                </span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-white mb-4">Goal Performance</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Goal Achievement Rate</span>
                <span className="text-primary-400 font-medium">
                  {dailyData.length > 0 ? Math.round((goalAchievedDays / dailyData.length) * 100) : 0}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Average Daily Goal</span>
                <span className="text-orange-400 font-medium">{weeklyGoal} kcal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Actual Daily Average</span>
                <span className="text-green-400 font-medium">{averageDaily} kcal</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default DailyCalorieTracker
