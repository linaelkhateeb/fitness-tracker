import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import { DataProvider } from './context/DataContext'

// Layouts
import PublicLayout from './layouts/PublicLayout'
import DashboardLayout from './layouts/DashboardLayout'

// Public Pages
import Home from './pages/public/Home'
import About from './pages/public/About'
import Features from './pages/public/Features'
import Contact from './pages/public/Contact'
import FAQ from './pages/public/FAQ'

// Auth Pages
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import ForgotPassword from './pages/auth/ForgotPassword'
import EmailVerification from './pages/auth/EmailVerification'

// Dashboard Pages
import Dashboard from './pages/dashboard/Dashboard'

// Workout Pages
import WorkoutList from './pages/workouts/WorkoutList'
import AddWorkout from './pages/workouts/AddWorkout'
import WorkoutDetails from './pages/workouts/WorkoutDetails'
import EditWorkout from './pages/workouts/EditWorkout'
import ExerciseLibrary from './pages/workouts/ExerciseLibrary'

// Nutrition Pages
import MealDashboard from './pages/nutrition/MealDashboard'
import AddMeal from './pages/nutrition/AddMeal'
import FoodDatabase from './pages/nutrition/FoodDatabase'
import DailyCalorieTracker from './pages/nutrition/DailyCalorieTracker'
import NutritionDetails from './pages/nutrition/NutritionDetails'

// Goal Pages
import GoalsOverview from './pages/goals/GoalsOverview'
import CreateGoal from './pages/goals/CreateGoal'
import GoalProgress from './pages/goals/GoalProgress'

// Analytics Pages
import ProgressCharts from './pages/analytics/ProgressCharts'
import Statistics from './pages/analytics/Statistics'
import Reports from './pages/analytics/Reports'

// Profile Pages
import UserProfile from './pages/profile/UserProfile'
import EditProfile from './pages/profile/EditProfile'
import Settings from './pages/profile/Settings'

// Utility Pages
import NotFound from './pages/public/NotFound'
import Loading from './pages/public/Loading'

// Components
import ToastContainer from './components/ui/ToastContainer'

function App() {
  useEffect(() => {
    // Initialize localStorage with default data if empty
    const initializeData = () => {
      if (!localStorage.getItem('fittrack_workouts')) {
        localStorage.setItem('fittrack_workouts', JSON.stringify([]))
      }
      if (!localStorage.getItem('fittrack_meals')) {
        localStorage.setItem('fittrack_meals', JSON.stringify([]))
      }
      if (!localStorage.getItem('fittrack_goals')) {
        localStorage.setItem('fittrack_goals', JSON.stringify([]))
      }
      if (!localStorage.getItem('fittrack_profile')) {
        localStorage.setItem('fittrack_profile', JSON.stringify({
          username: '',
          email: '',
          height: '',
          weight: '',
          age: '',
          fitnessGoals: []
        }))
      }
    }
    initializeData()
  }, [])

  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen bg-dark-bg"
          >
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<Home />} />
                <Route path="about" element={<About />} />
                <Route path="features" element={<Features />} />
                <Route path="contact" element={<Contact />} />
                <Route path="faq" element={<FAQ />} />
                <Route path="login" element={<Login />} />
                <Route path="signup" element={<Signup />} />
                <Route path="forgot-password" element={<ForgotPassword />} />
                <Route path="email-verification" element={<EmailVerification />} />
              </Route>

              {/* Dashboard Routes */}
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<Dashboard />} />
                
                {/* Workout Routes */}
                <Route path="workouts" element={<WorkoutList />} />
                <Route path="workouts/add" element={<AddWorkout />} />
                <Route path="workouts/:id" element={<WorkoutDetails />} />
                <Route path="workouts/edit/:id" element={<EditWorkout />} />
                <Route path="exercises" element={<ExerciseLibrary />} />
                
                {/* Nutrition Routes */}
                <Route path="nutrition" element={<MealDashboard />} />
                <Route path="nutrition/add" element={<AddMeal />} />
                <Route path="nutrition/food-database" element={<FoodDatabase />} />
                <Route path="nutrition/calories" element={<DailyCalorieTracker />} />
                <Route path="nutrition/details" element={<NutritionDetails />} />
                
                {/* Goal Routes */}
                <Route path="goals" element={<GoalsOverview />} />
                <Route path="goals/create" element={<CreateGoal />} />
                <Route path="goals/:id" element={<GoalProgress />} />
                
                {/* Analytics Routes */}
                <Route path="analytics" element={<ProgressCharts />} />
                <Route path="statistics" element={<Statistics />} />
                <Route path="reports" element={<Reports />} />
                
                {/* Profile Routes */}
                <Route path="profile" element={<UserProfile />} />
                <Route path="profile/edit" element={<EditProfile />} />
                <Route path="settings" element={<Settings />} />
              </Route>

              {/* Utility Routes */}
              <Route path="/loading" element={<Loading />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            
            <ToastContainer />
          </motion.div>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
