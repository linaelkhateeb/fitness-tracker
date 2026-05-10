import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { useData } from '../../context/DataContext'
import { 
  TrendingUp, 
  Calendar, 
  Activity, 
  Target,
  Flame,
  Users,
  Award
} from 'lucide-react'

const Statistics = () => {
  const { workouts, meals, goals } = useData()
  const [timeRange, setTimeRange] = useState('week')

  // Generate mock statistics data
  const generateWeeklyStats = () => {
    const days = 7
    const data = []
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toLocaleDateString('en', { month: 'short', day: 'numeric' })
      
      // Generate random but realistic data
      const dayWorkouts = Math.floor(Math.random() * 3)
      const dayMeals = Math.floor(Math.random() * 4)
      const dayCalories = Math.floor(Math.random() * 500) + 1800
      const dayCaloriesBurned = Math.floor(Math.random() * 300) + 150
      
      data.push({
        date: dateStr,
        workouts: dayWorkouts,
        meals: dayMeals,
        caloriesConsumed: dayCalories,
        caloriesBurned: dayCaloriesBurned,
        netCalories: dayCalories - dayCaloriesBurned
      })
    }
    
    return data
  }

  const generateMonthlyStats = () => {
    const data = []
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    
    months.forEach((month, index) => {
      data.push({
        month,
        workouts: Math.floor(Math.random() * 30) + 10,
        meals: Math.floor(Math.random() * 40) + 15,
        caloriesConsumed: Math.floor(Math.random() * 2000) + 18000,
        caloriesBurned: Math.floor(Math.random() * 800) + 6000,
        netCalories: Math.floor(Math.random() * 1000) + 12000
      })
    })
    
    return data
  }

  const [weeklyData, setWeeklyData] = useState(generateWeeklyStats())
  const [monthlyData, setMonthlyData] = useState(generateMonthlyStats())

  useEffect(() => {
    setWeeklyData(generateWeeklyStats())
    setMonthlyData(generateMonthlyStats())
  }, [timeRange])

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-dark-border">
          <p className="text-sm text-gray-300 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm text-white">
              {entry.name}: {entry.value}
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
          <h1 className="text-3xl font-bold text-white mb-2">Statistics</h1>
          <p className="text-gray-400">
            Comprehensive analytics and performance metrics
          </p>
        </div>
        
        <div className="flex space-x-2 mt-4 sm:mt-0">
          {[
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
            { value: 'quarter', label: 'Quarter' },
            { value: 'year', label: 'Year' }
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
              <Activity className="h-6 w-6 text-primary-400" />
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
              {workouts.reduce((sum, w) => sum + (w.calories || 0), 0).toLocaleString()}
            </span>
          </div>
          <p className="text-sm text-gray-400">Total Calories Burned</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-green-500/10">
              <Target className="h-6 w-6 text-green-400" />
            </div>
            <span className="text-2xl font-bold text-white">{meals.length}</span>
          </div>
          <p className="text-sm text-gray-400">Total Meals Logged</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-blue-500/10">
              <TrendingUp className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-2xl font-bold text-white">{goals.length}</span>
          </div>
          <p className="text-sm text-gray-400">Active Goals</p>
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="stat-card"
        >
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary-400" />
            <span>Weekly Activity</span>
          </h2>
          
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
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
              <Bar dataKey="workouts" fill="#10b981" />
              <Bar dataKey="meals" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Monthly Trends Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="stat-card"
        >
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-primary-400" />
            <span>Monthly Trends</span>
          </h2>
          
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="month" 
                stroke="#9ca3af"
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <YAxis 
                stroke="#9ca3af"
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="workouts" stroke="#10b981" strokeWidth={3} />
              <Line type="monotone" dataKey="meals" stroke="#3b82f6" strokeWidth={3} />
              <Line type="monotone" dataKey="caloriesConsumed" stroke="#f59e0b" strokeWidth={3} />
              <Line type="monotone" dataKey="caloriesBurned" stroke="#ef4444" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Performance Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="stat-card"
      >
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
          <Award className="h-5 w-5 text-primary-400" />
            <span>Performance Metrics</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">87%</div>
              <div className="text-sm text-gray-400 mb-4">Goal Completion Rate</div>
              <div className="w-full bg-dark-border rounded-full h-4">
                <div className="h-full bg-green-500 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">23</div>
              <div className="text-sm text-gray-400 mb-4">Average Workout Duration</div>
              <div className="text-lg font-bold text-primary-400">minutes</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">4.8</div>
              <div className="text-sm text-gray-400 mb-4">Average Daily Calories</div>
              <div className="text-lg font-bold text-orange-400">kcal</div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">156</div>
              <div className="text-sm text-gray-400 mb-4">Total Active Days</div>
              <div className="text-lg font-bold text-blue-400">days</div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-dark-border">
          <div className="text-center">
            <p className="text-sm text-gray-400">
              Statistics calculated from the last {timeRange === 'week' ? '7' : timeRange === 'month' ? '30' : '90'} days
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Statistics
