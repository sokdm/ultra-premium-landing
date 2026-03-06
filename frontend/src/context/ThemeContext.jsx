import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}

export const ThemeProvider = ({ children }) => {
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/settings`)
      setSettings(data)
      applyTheme(data.theme)
    } catch (error) {
      console.error('Failed to fetch settings:', error)
      // Apply default theme on error
      applyTheme({
        primaryColor: '#6366f1',
        secondaryColor: '#8b5cf6',
        accentColor: '#f59e0b',
        backgroundColor: '#0f172a',
        surfaceColor: '#1e293b',
        textColor: '#f8fafc'
      })
    } finally {
      setLoading(false)
    }
  }

  const applyTheme = (theme) => {
    if (!theme) return
    
    const root = document.documentElement
    root.style.setProperty('--primary', theme.primaryColor || '#6366f1')
    root.style.setProperty('--secondary', theme.secondaryColor || '#8b5cf6')
    root.style.setProperty('--accent', theme.accentColor || '#f59e0b')
    root.style.setProperty('--background', theme.backgroundColor || '#0f172a')
    root.style.setProperty('--surface', theme.surfaceColor || '#1e293b')
    root.style.setProperty('--text', theme.textColor || '#f8fafc')
  }

  const updateSettings = async (newSettings) => {
    try {
      const token = localStorage.getItem('token')
      const { data } = await axios.put(`${API_URL}/settings`, newSettings, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSettings(data)
      applyTheme(data.theme)
      return data
    } catch (error) {
      throw error
    }
  }

  return (
    <ThemeContext.Provider value={{ settings, loading, updateSettings, refreshSettings: fetchSettings }}>
      {children}
    </ThemeContext.Provider>
  )
}
