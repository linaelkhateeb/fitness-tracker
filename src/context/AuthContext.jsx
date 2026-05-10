import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('fittrack_user')
    return savedUser ? JSON.parse(savedUser) : null
  })
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem('fittrack_user')
  })

  useEffect(() => {
    if (user) {
      localStorage.setItem('fittrack_user', JSON.stringify(user))
      setIsAuthenticated(true)
    } else {
      localStorage.removeItem('fittrack_user')
      setIsAuthenticated(false)
    }
  }, [user])

  const login = (email, password) => {
    // Mock authentication - in real app, this would call an API
    const mockUser = {
      id: Date.now(),
      email,
      username: email.split('@')[0],
      name: 'John Doe',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    }
    setUser(mockUser)
    return { success: true, user: mockUser }
  }

  const signup = (userData) => {
    // Mock signup - in real app, this would call an API
    const newUser = {
      id: Date.now(),
      ...userData,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    }
    setUser(newUser)
    return { success: true, user: newUser }
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
  }

  const updateProfile = (updates) => {
    setUser(prev => ({ ...prev, ...updates }))
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      signup,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  )
}
