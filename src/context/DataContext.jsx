import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const [workouts, setWorkouts] = useState([])
  const [meals, setMeals] = useState([])
  const [goals, setGoals] = useState([])
  const [profile, setProfile] = useState({})

  useEffect(() => {
    // Load data from localStorage on mount
    const savedWorkouts = localStorage.getItem('fittrack_workouts')
    const savedMeals = localStorage.getItem('fittrack_meals')
    const savedGoals = localStorage.getItem('fittrack_goals')
    const savedProfile = localStorage.getItem('fittrack_profile')

    if (savedWorkouts) setWorkouts(JSON.parse(savedWorkouts))
    if (savedMeals) setMeals(JSON.parse(savedMeals))
    if (savedGoals) setGoals(JSON.parse(savedGoals))
    if (savedProfile) setProfile(JSON.parse(savedProfile))
  }, [])

  useEffect(() => {
    localStorage.setItem('fittrack_workouts', JSON.stringify(workouts))
  }, [workouts])

  useEffect(() => {
    localStorage.setItem('fittrack_meals', JSON.stringify(meals))
  }, [meals])

  useEffect(() => {
    localStorage.setItem('fittrack_goals', JSON.stringify(goals))
  }, [goals])

  useEffect(() => {
    localStorage.setItem('fittrack_profile', JSON.stringify(profile))
  }, [profile])

  const addWorkout = (workout) => {
    const newWorkout = {
      id: Date.now(),
      ...workout,
      createdAt: new Date().toISOString()
    }
    setWorkouts(prev => [newWorkout, ...prev])
    return newWorkout
  }

  const updateWorkout = (id, updates) => {
    setWorkouts(prev => prev.map(workout => 
      workout.id === id ? { ...workout, ...updates } : workout
    ))
  }

  const deleteWorkout = (id) => {
    setWorkouts(prev => prev.filter(workout => workout.id !== id))
  }

  const addMeal = (meal) => {
    const newMeal = {
      id: Date.now(),
      ...meal,
      createdAt: new Date().toISOString()
    }
    setMeals(prev => [newMeal, ...prev])
    return newMeal
  }

  const updateMeal = (id, updates) => {
    setMeals(prev => prev.map(meal => 
      meal.id === id ? { ...meal, ...updates } : meal
    ))
  }

  const deleteMeal = (id) => {
    setMeals(prev => prev.filter(meal => meal.id !== id))
  }

  const addGoal = (goal) => {
    const newGoal = {
      id: Date.now(),
      ...goal,
      createdAt: new Date().toISOString(),
      progress: 0
    }
    setGoals(prev => [newGoal, ...prev])
    return newGoal
  }

  const updateGoal = (id, updates) => {
    setGoals(prev => prev.map(goal => 
      goal.id === id ? { ...goal, ...updates } : goal
    ))
  }

  const deleteGoal = (id) => {
    setGoals(prev => prev.filter(goal => goal.id !== id))
  }

  const updateProfile = (updates) => {
    setProfile(prev => ({ ...prev, ...updates }))
  }

  const getTodayStats = () => {
    const today = new Date().toDateString()
    const todayWorkouts = workouts.filter(w => 
      new Date(w.createdAt).toDateString() === today
    )
    const todayMeals = meals.filter(m => 
      new Date(m.createdAt).toDateString() === today
    )

    const totalCaloriesBurned = todayWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0)
    const totalCaloriesConsumed = todayMeals.reduce((sum, m) => sum + (m.calories || 0), 0)

    return {
      workouts: todayWorkouts.length,
      meals: todayMeals.length,
      caloriesBurned: totalCaloriesBurned,
      caloriesConsumed: totalCaloriesConsumed,
      netCalories: totalCaloriesConsumed - totalCaloriesBurned
    }
  }

  return (
    <DataContext.Provider value={{
      workouts,
      meals,
      goals,
      profile,
      addWorkout,
      updateWorkout,
      deleteWorkout,
      addMeal,
      updateMeal,
      deleteMeal,
      addGoal,
      updateGoal,
      deleteGoal,
      updateProfile,
      getTodayStats
    }}>
      {children}
    </DataContext.Provider>
  )
}
