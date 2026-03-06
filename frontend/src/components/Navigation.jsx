import { useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

const Navigation = () => {
  const { settings } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const navigation = settings?.navigation || [
    { label: 'Home', href: '#home', visible: true },
    { label: 'Features', href: '#features', visible: true },
    { label: 'Pricing', href: '#pricing', visible: true },
    { label: 'Contact', href: '#contact', visible: true }
  ]
  const branding = settings?.branding || {}
  const theme = settings?.theme || {}

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const primaryColor = theme.primaryColor || '#6366f1'
  const textColor = theme.textColor || '#f8fafc'

  const styles = {
    nav: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 50,
      padding: scrolled ? '15px 20px' : '20px',
      background: scrolled ? 'rgba(15, 23, 42, 0.8)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.1)' : 'none',
      transition: 'all 0.3s ease'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      background: `linear-gradient(to right, ${primaryColor}, ${theme.secondaryColor || '#8b5cf6'})`,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      textDecoration: 'none'
    },
    links: {
      display: 'flex',
      gap: '30px',
      alignItems: 'center',
      listStyle: 'none',
      margin: 0,
      padding: 0
    },
    link: {
      color: textColor,
      textDecoration: 'none',
      opacity: 0.8,
      transition: 'opacity 0.3s',
      fontWeight: 500
    },
    adminBtn: {
      padding: '10px 20px',
      borderRadius: '50px',
      background: `linear-gradient(to right, ${primaryColor}, ${theme.secondaryColor || '#8b5cf6'})`,
      color: 'white',
      textDecoration: 'none',
      fontWeight: 600,
      fontSize: '0.875rem'
    }
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <a href="#" style={styles.logo}>
          {branding.siteName || 'Ultra Premium'}
        </a>
        
        <ul style={styles.links}>
          {navigation.filter(item => item.visible).map((item) => (
            <li key={item.href}>
              <a 
                href={item.href} 
                style={styles.link}
                onMouseEnter={(e) => e.target.style.opacity = '1'}
                onMouseLeave={(e) => e.target.style.opacity = '0.8'}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/admin" style={styles.adminBtn}>
              Admin
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
