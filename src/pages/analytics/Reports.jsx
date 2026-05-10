import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Download, 
  Calendar, 
  TrendingUp, 
  FileText, 
  BarChart3,
  Filter,
  Eye,
  Share2
} from 'lucide-react'
import { useData } from '../../context/DataContext'

const Reports = () => {
  const { workouts, meals, goals } = useData()
  const [reportType, setReportType] = useState('monthly')
  const [dateRange, setDateRange] = useState('current-month')
  const [generatedReport, setGeneratedReport] = useState(null)

  const reportTypes = [
    { value: 'monthly', label: 'Monthly Summary' },
    { value: 'weekly', label: 'Weekly Report' },
    { value: 'workout', label: 'Workout Analysis' },
    { value: 'nutrition', label: 'Nutrition Report' },
    { value: 'goals', label: 'Goals Progress' },
    { value: 'comprehensive', label: 'Comprehensive Report' }
  ]

  const generateReport = () => {
    const report = {
      title: `${reportType === 'monthly' ? 'Monthly' : reportType === 'weekly' ? 'Weekly' : ''} Fitness Report`,
      generatedAt: new Date().toISOString(),
      data: {}
    }

    switch (reportType) {
      case 'monthly':
        report.data = {
          summary: {
            totalWorkouts: workouts.length,
            totalMeals: meals.length,
            activeGoals: goals.length,
            totalCaloriesBurned: workouts.reduce((sum, w) => sum + (w.calories || 0), 0),
            totalCaloriesConsumed: meals.reduce((sum, m) => sum + (m.calories || 0), 0)
          },
          workouts: workouts.slice(0, 5),
          meals: meals.slice(0, 5),
          goals: goals.slice(0, 3)
        }
        break
      
      case 'weekly':
        report.data = {
          summary: {
            weeklyWorkouts: Math.floor(Math.random() * 10) + 5,
            weeklyMeals: Math.floor(Math.random() * 20) + 10,
            avgCaloriesPerDay: Math.floor(Math.random() * 500) + 2000
          },
          dailyBreakdown: Array.from({ length: 7 }, (_, i) => ({
            day: i + 1,
            workouts: Math.floor(Math.random() * 3),
            calories: Math.floor(Math.random() * 300) + 1800
          }))
        }
        break
      
      case 'workout':
        report.data = {
          summary: {
            totalWorkouts: workouts.length,
            avgDuration: Math.floor(Math.random() * 20) + 30,
            totalCaloriesBurned: workouts.reduce((sum, w) => sum + (w.calories || 0), 0)
          },
          topExercises: [
            { name: 'Bench Press', count: Math.floor(Math.random() * 20) + 10 },
            { name: 'Squats', count: Math.floor(Math.random() * 15) + 8 },
            { name: 'Deadlifts', count: Math.floor(Math.random() * 10) + 5 },
            { name: 'Running', count: Math.floor(Math.random() * 25) + 12 }
          ],
          recentWorkouts: workouts.slice(0, 5)
        }
        break
      
      case 'nutrition':
        report.data = {
          summary: {
            totalMeals: meals.length,
            avgCaloriesPerMeal: Math.floor(Math.random() * 400) + 400,
            totalProtein: meals.reduce((sum, m) => sum + (m.protein || 0), 0)
          },
          macroBreakdown: {
            protein: Math.floor(Math.random() * 30) + 20,
            carbs: Math.floor(Math.random() * 40) + 30,
            fats: Math.floor(Math.random() * 20) + 15
          },
          topFoods: [
            { name: 'Chicken Breast', calories: 165, frequency: Math.floor(Math.random() * 10) + 5 },
            { name: 'Brown Rice', calories: 216, frequency: Math.floor(Math.random() * 8) + 3 },
            { name: 'Greek Yogurt', calories: 59, frequency: Math.floor(Math.random() * 6) + 2 }
          ]
        }
        break
      
      case 'goals':
        report.data = {
          summary: {
            totalGoals: goals.length,
            completedGoals: goals.filter(g => g.progress >= 100).length,
            avgProgress: Math.floor(Math.random() * 30) + 40
          },
          goalsProgress: goals.map(g => ({
            title: g.title,
            progress: g.progress,
            status: g.progress >= 100 ? 'Completed' : g.progress >= 50 ? 'On Track' : 'Behind'
          })),
          milestones: [
            { title: 'First Goal Created', date: '2024-01-15', achieved: true },
            { title: 'Lost 10kg', date: '2024-03-20', achieved: true },
            { title: 'Ran First 5K', date: '2024-04-10', achieved: true }
          ]
        }
        break
      
      case 'comprehensive':
        report.data = {
          summary: {
            totalWorkouts: workouts.length,
            totalMeals: meals.length,
            totalGoals: goals.length,
            totalActiveDays: Math.floor(Math.random() * 100) + 50
          },
          monthlyTrends: Array.from({ length: 3 }, (_, i) => ({
            month: `Month ${i + 1}`,
            workouts: Math.floor(Math.random() * 30) + i * 5,
            calories: Math.floor(Math.random() * 2000) + i * 500
          })),
          achievements: [
            { title: '7-Day Workout Streak', date: '2024-02-01' },
            { title: '100 Workouts Completed', date: '2024-03-15' },
            { title: 'Perfect Week Nutrition', date: '2024-04-20' }
          ]
        }
        break
      
      default:
        report.data = { summary: {}, details: {} }
    }

    setGeneratedReport(report)
  }

  const handleGenerateReport = () => {
    generateReport()
  }

  const handleDownloadReport = () => {
    if (!generatedReport) return

    const reportData = JSON.stringify(generatedReport, null, 2)
    const blob = new Blob([reportData], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${reportType}-report-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleShareReport = () => {
    if (!generatedReport) return
    
    const shareData = {
      title: generatedReport.title,
      summary: generatedReport.data.summary,
      url: window.location.href
    }
    
    if (navigator.share) {
      navigator.share(shareData)
    } else {
      // Fallback to copying to clipboard
      navigator.clipboard.writeText(JSON.stringify(shareData, null, 2))
      alert('Report summary copied to clipboard!')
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
          <h1 className="text-3xl font-bold text-white mb-2">Reports</h1>
          <p className="text-gray-400">
            Generate and export detailed fitness reports
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Configuration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold text-white mb-6 flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary-400" />
              <span>Report Configuration</span>
            </h2>
            
            <div className="space-y-6">
              {/* Report Type */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Report Type
                </label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="input-field"
                >
                  {reportTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Date Range
                </label>
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="input-field"
                >
                  <option value="current-month">Current Month</option>
                  <option value="last-month">Last Month</option>
                  <option value="current-quarter">Current Quarter</option>
                  <option value="last-quarter">Last Quarter</option>
                  <option value="current-year">Current Year</option>
                  <option value="custom">Custom Range</option>
                </select>
              </div>

              {/* Generate Button */}
              <motion.button
                onClick={handleGenerateReport}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-primary w-full"
              >
                <div className="flex items-center justify-center space-x-2">
                  <BarChart3 className="h-4 w-4" />
                  <span>Generate Report</span>
                </div>
              </motion.button>
            </div>
          </div>

          {/* Report Preview */}
          {generatedReport && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">{generatedReport.title}</h3>
                <div className="flex space-x-2">
                  <span className="text-sm text-gray-400">
                    Generated: {new Date(generatedReport.generatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Report Summary */}
              {generatedReport.data.summary && (
                <div className="mb-6">
                  <h4 className="text-lg font-medium text-white mb-4">Summary</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(generatedReport.data.summary).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-2xl font-bold gradient-text mb-1">
                          {typeof value === 'number' ? value.toLocaleString() : value}
                        </div>
                        <div className="text-sm text-gray-400">
                          {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Report Details */}
              <div className="space-y-6">
                {/* Workouts Section */}
                {generatedReport.data.workouts && (
                  <div>
                    <h4 className="text-lg font-medium text-white mb-4">Recent Workouts</h4>
                    <div className="space-y-2">
                      {generatedReport.data.workouts.map((workout, index) => (
                        <div key={index} className="p-3 rounded-lg bg-dark-card/50 border border-dark-border">
                          <div className="flex justify-between items-center">
                            <span className="text-white font-medium">{workout.name}</span>
                            <span className="text-sm text-gray-400">
                              {workout.duration || 0} min • {workout.calories || 0} kcal
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Meals Section */}
                {generatedReport.data.meals && (
                  <div>
                    <h4 className="text-lg font-medium text-white mb-4">Recent Meals</h4>
                    <div className="space-y-2">
                      {generatedReport.data.meals.map((meal, index) => (
                        <div key={index} className="p-3 rounded-lg bg-dark-card/50 border border-dark-border">
                          <div className="flex justify-between items-center">
                            <span className="text-white font-medium">{meal.name}</span>
                            <span className="text-sm text-gray-400">
                              {meal.calories || 0} kcal
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Goals Section */}
                {generatedReport.data.goalsProgress && (
                  <div>
                    <h4 className="text-lg font-medium text-white mb-4">Goals Progress</h4>
                    <div className="space-y-2">
                      {generatedReport.data.goalsProgress.map((goal, index) => (
                        <div key={index} className="p-3 rounded-lg bg-dark-card/50 border border-dark-border">
                          <div className="flex justify-between items-center">
                            <span className="text-white font-medium">{goal.title}</span>
                            <div className="flex items-center space-x-2">
                              <div className="w-24 bg-dark-border rounded-full h-2">
                                <div 
                                  className={`h-full rounded-full ${
                                    goal.status === 'Completed' ? 'bg-green-500' :
                                    goal.status === 'On Track' ? 'bg-blue-500' : 'bg-red-500'
                                  }`}
                                  style={{ width: `${goal.progress}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-gray-400">{goal.progress}%</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-6 border-t border-dark-border">
                <motion.button
                  onClick={handleDownloadReport}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 btn-secondary"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </div>
                </motion.button>

                <motion.button
                  onClick={handleShareReport}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 btn-secondary"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Share2 className="h-4 w-4" />
                    <span>Share</span>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Reports
