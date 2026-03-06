import { useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import Hero from '../components/sections/Hero'
import Features from '../components/sections/Features'
import Pricing from '../components/sections/Pricing'
import Contact from '../components/sections/Contact'
import Footer from '../components/sections/Footer'
import Navigation from '../components/Navigation'

const LandingPage = () => {
  const { settings, loading } = useTheme()

  useEffect(() => {
    if (settings?.seo) {
      document.title = settings.seo.title || settings.branding?.siteName || 'Ultra Premium'
    }
  }, [settings])

  // Apply background color from theme
  useEffect(() => {
    if (settings?.theme?.backgroundColor) {
      document.body.style.backgroundColor = settings.theme.backgroundColor
    }
  }, [settings])

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#0f172a'
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{ 
            width: '50px', 
            height: '50px', 
            border: '3px solid #6366f1', 
            borderTop: '3px solid transparent',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 20px'
          }} />
          <p>Loading...</p>
        </div>
        <style>{`
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    )
  }

  const theme = settings?.theme || {}
  const textColor = theme.textColor || '#f8fafc'

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: theme.backgroundColor || '#0f172a',
      color: textColor,
      fontFamily: theme.fontFamily || 'Inter, sans-serif'
    }}>
      <Navigation />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
