import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  User, 
  Mail, 
  Calendar, 
  MapPin, 
  Activity,
  Award,
  Target,
  Flame,
  TrendingUp,
  Edit
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'

const UserProfile = () => {
  const { user, updateProfile } = useAuth()
  const { workouts, meals, goals } = useData()
  const [userStats, setUserStats] = useState({
    totalWorkouts: 0,
    totalCaloriesBurned: 0,
    totalMeals: 0,
    totalCaloriesConsumed: 0,
    activeGoals: 0,
    completedGoals: 0
  })

  useEffect(() => {
    const stats = {
      totalWorkouts: workouts.length,
      totalCaloriesBurned: workouts.reduce((sum, w) => sum + (w.calories || 0), 0),
      totalMeals: meals.length,
      totalCaloriesConsumed: meals.reduce((sum, m) => sum + (m.calories || 0), 0),
      activeGoals: goals.filter(g => g.progress < 100).length,
      completedGoals: goals.filter(g => g.progress >= 100).length
    }
    setUserStats(stats)
  }, [workouts, meals, goals])

  const achievements = [
    { id: 1, name: 'First Workout', description: 'Completed your first workout', icon: Activity, unlocked: userStats.totalWorkouts > 0 },
    { id: 2, name: 'Week Warrior', description: '7 day workout streak', icon: Flame, unlocked: userStats.totalWorkouts >= 7 },
    { id: 3, name: 'Goal Setter', description: 'Created your first goal', icon: Target, unlocked: goals.length > 0 },
    { id: 4, name: 'Nutrition Pro', description: 'Logged 50 meals', icon: Award, unlocked: userStats.totalMeals >= 50 },
    { id: 5, name: 'Calorie Crusher', description: 'Burned 10,000 calories', icon: TrendingUp, unlocked: userStats.totalCaloriesBurned >= 10000 }
  ]

  const memberSince = user ? new Date(user.id).toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  }) : 'Unknown'

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Profile</h1>
          <p className="text-gray-400">
            Manage your account and view your fitness statistics
          </p>
        </div>
        <Link
          to="/dashboard/profile/edit"
          className="btn-primary inline-flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Edit className="h-4 w-4" />
          <span>Edit Profile</span>
        </Link>
      </motion.div>

      {/* Profile Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-8"
      >
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 flex items-center justify-center">
              <span className="text-3xl font-bold text-white">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-2 border-dark-card"></div>
          </div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">
              {user?.name || 'User'}
            </h2>
            <p className="text-gray-400 mb-4">@{user?.username || 'username'}</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <Mail className="h-4 w-4 text-gray-400" />
                <span className="text-gray-300">{user?.email || 'user@example.com'}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-gray-300">Member since {memberSince}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-gray-300">San Francisco, CA</span>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <Award className="h-4 w-4 text-primary-400" />
                <span className="text-primary-400 font-medium">Premium Member</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-primary-500/10">
              <Activity className="h-6 w-6 text-primary-400" />
            </div>
            <span className="text-2xl font-bold text-white">{userStats.totalWorkouts}</span>
          </div>
          <p className="text-sm text-gray-400">Total Workouts</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-orange-500/10">
              <Flame className="h-6 w-6 text-orange-400" />
            </div>
            <span className="text-2xl font-bold text-white">{userStats.totalCaloriesBurned.toLocaleString()}</span>
          </div>
          <p className="text-sm text-gray-400">Calories Burned</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-blue-500/10">
              <Target className="h-6 w-6 text-blue-400" />
            </div>
            <span className="text-2xl font-bold text-white">{userStats.totalMeals}</span>
          </div>
          <p className="text-sm text-gray-400">Meals Logged</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-green-500/10">
              <TrendingUp className="h-6 w-6 text-green-400" />
            </div>
            <span className="text-2xl font-bold text-white">{userStats.completedGoals}</span>
          </div>
          <p className="text-sm text-gray-400">Goals Completed</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-yellow-500/10">
              <Award className="h-6 w-6 text-yellow-400" />
            </div>
            <span className="text-2xl font-bold text-white">{achievements.filter(a => a.unlocked).length}</span>
          </div>
          <p className="text-sm text-gray-400">Achievements</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-lg bg-purple-500/10">
              <Target className="h-6 w-6 text-purple-400" />
            </div>
            <span className="text-2xl font-bold text-white">{userStats.activeGoals}</span>
          </div>
          <p className="text-sm text-gray-400">Active Goals</p>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
          <Award className="h-5 w-5 text-primary-400" />
          <span>Achievements</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`p-4 rounded-lg border transition-all duration-200 ${
                  achievement.unlocked
                    ? 'bg-primary-500/10 border-primary-500/20'
                    : 'bg-dark-card/50 border-dark-border opacity-50'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${
                    achievement.unlocked
                      ? 'bg-primary-500/20'
                      : 'bg-gray-500/10'
                  }`}>
                    <Icon className={`h-5 w-5 ${
                      achievement.unlocked
                        ? 'text-primary-400'
                        : 'text-gray-500'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-medium mb-1 ${
                      achievement.unlocked
                        ? 'text-white'
                        : 'text-gray-400'
                    }`}>
                      {achievement.name}
                    </h3>
                    <p className={`text-xs ${
                      achievement.unlocked
                        ? 'text-gray-300'
                        : 'text-gray-500'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}

export default UserProfile
