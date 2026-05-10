import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Activity,
  Flame,
  Target,
  TrendingUp,
  Droplets,
  Weight,
  Calendar,
  Plus,
  Clock,
  Award
} from 'lucide-react'
import { useData } from '../../context/DataContext'
import { useAuth } from '../../context/AuthContext'
import StatCard from '../../components/ui/StatCard'
import ProgressCard from '../../components/ui/ProgressCard'

const Dashboard = () => {
  const { getTodayStats, workouts, meals, goals } = useData()
  const { user } = useAuth()
  const [todayStats, setTodayStats] = useState({})
  const [recentActivities, setRecentActivities] = useState([])

  useEffect(() => {
    const stats = getTodayStats()
    setTodayStats(stats)

    // Get recent activities
    const recentWorkouts = workouts.slice(0, 3)
    const recentMeals = meals.slice(0, 3)
    const activities = [...recentWorkouts, ...recentMeals]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
    setRecentActivities(activities)
  }, [getTodayStats, workouts, meals])

  const weeklyStats = {
    workouts: workouts.length,
    caloriesBurned: workouts.reduce((sum, w) => sum + (w.calories || 0), 0),
    caloriesConsumed: meals.reduce((sum, m) => sum + (m.calories || 0), 0),
    activeGoals: goals.filter(g => g.progress < 100).length
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {user?.name || 'User'}! 👋
            </h1>
            <p className="text-gray-400">
              Here's your fitness overview for {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <Link
              to="/dashboard/workouts/add"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Quick Workout</span>
            </Link>
            <Link
              to="/dashboard/nutrition/add"
              className="btn-secondary inline-flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add Meal</span>
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatCard
            title="Today's Workouts"
            value={todayStats.workouts || 0}
            icon={Activity}
            color="primary"
            change={todayStats.workouts > 0 ? 'Completed' : 'None yet'}
            changeType={todayStats.workouts > 0 ? 'increase' : 'neutral'}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <StatCard
            title="Calories Burned"
            value={todayStats.caloriesBurned || 0}
            icon={Flame}
            color="orange"
            change={`${todayStats.caloriesBurned || 0} kcal`}
            changeType={todayStats.caloriesBurned > 0 ? 'increase' : 'neutral'}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <StatCard
            title="Calories Consumed"
            value={todayStats.caloriesConsumed || 0}
            icon={Target}
            color="accent"
            change={`${todayStats.caloriesConsumed || 0} kcal`}
            changeType={todayStats.caloriesConsumed > 0 ? 'increase' : 'neutral'}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <StatCard
            title="Net Calories"
            value={todayStats.netCalories || 0}
            icon={TrendingUp}
            color={todayStats.netCalories > 0 ? 'warning' : 'success'}
            change={todayStats.netCalories > 0 ? 'Surplus' : 'Deficit'}
            changeType={todayStats.netCalories > 0 ? 'increase' : 'decrease'}
          />
        </motion.div>
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <ProgressCard
            title="Daily Water Intake"
            current={6}
            target={8}
            unit=" glasses"
            color="blue"
            icon={Droplets}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <ProgressCard
            title="Weekly Workout Goal"
            current={weeklyStats.workouts}
            target={5}
            unit=" workouts"
            color="primary"
            icon={Activity}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <ProgressCard
            title="Active Goals"
            current={weeklyStats.activeGoals}
            target={goals.length}
            unit=" goals"
            color="success"
            icon={Target}
          />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="lg:col-span-2"
        >
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-white flex items-center space-x-2">
                <Clock className="h-5 w-5 text-primary-400" />
                <span>Recent Activities</span>
              </h2>
              <Link
                to="/dashboard/analytics"
                className="text-sm text-primary-400 hover:text-primary-300 transition-colors duration-200"
              >
                View All
              </Link>
            </div>
            
            <div className="space-y-4">
              {recentActivities.length > 0 ? (
                recentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-dark-card/50 hover:bg-dark-card/70 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        activity.calories ? 'bg-orange-500/10' : 'bg-green-500/10'
                      }`}>
                        {activity.calories ? (
                          <Activity className="h-4 w-4 text-orange-400" />
                        ) : (
                          <Target className="h-4 w-4 text-green-400" />
                        )}
                      </div>
                      <div>
                        <p className="text-white font-medium">
                          {activity.name || activity.workoutName || 'Activity'}
                        </p>
                        <p className="text-sm text-gray-400">
                          {new Date(activity.createdAt).toLocaleDateString()} • 
                          {activity.calories ? ` ${activity.calories} kcal burned` : ` ${activity.calories || 0} kcal consumed`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-400">
                        {activity.duration ? `${activity.duration} min` : ''}
                      </p>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-400">No recent activities</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Start tracking your workouts and meals to see them here
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
              <Plus className="h-5 w-5 text-primary-400" />
              <span>Quick Actions</span>
            </h2>
            
            <div className="space-y-3">
              <Link
                to="/dashboard/workouts/add"
                className="block p-4 rounded-lg bg-primary-500/10 hover:bg-primary-500/20 transition-colors duration-200 border border-primary-500/20"
              >
                <div className="flex items-center space-x-3">
                  <Activity className="h-5 w-5 text-primary-400" />
                  <div>
                    <p className="text-white font-medium">Add Workout</p>
                    <p className="text-xs text-gray-400">Track your exercise</p>
                  </div>
                </div>
              </Link>

              <Link
                to="/dashboard/nutrition/add"
                className="block p-4 rounded-lg bg-accent-500/10 hover:bg-accent-500/20 transition-colors duration-200 border border-accent-500/20"
              >
                <div className="flex items-center space-x-3">
                  <Target className="h-5 w-5 text-accent-400" />
                  <div>
                    <p className="text-white font-medium">Log Meal</p>
                    <p className="text-xs text-gray-400">Track your nutrition</p>
                  </div>
                </div>
              </Link>

              <Link
                to="/dashboard/goals/create"
                className="block p-4 rounded-lg bg-success-500/10 hover:bg-success-500/20 transition-colors duration-200 border border-success-500/20"
              >
                <div className="flex items-center space-x-3">
                  <Award className="h-5 w-5 text-green-400" />
                  <div>
                    <p className="text-white font-medium">Set Goal</p>
                    <p className="text-xs text-gray-400">Create new fitness goal</p>
                  </div>
                </div>
              </Link>

              <Link
                to="/dashboard/analytics"
                className="block p-4 rounded-lg bg-warning-500/10 hover:bg-warning-500/20 transition-colors duration-200 border border-warning-500/20"
              >
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-5 w-5 text-yellow-400" />
                  <div>
                    <p className="text-white font-medium">View Analytics</p>
                    <p className="text-xs text-gray-400">Check your progress</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard
