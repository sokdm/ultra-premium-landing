import { useState } from 'react'
import { Routes, Route, NavLink, useNavigate } from 'react-router-dom'
import ThemeEditor from '../components/admin/ThemeEditor'
import ContentEditor from '../components/admin/ContentEditor'
import MediaManager from '../components/admin/MediaManager'
import SiteSettings from '../components/admin/SiteSettings'

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/admin/login')
  }

  const navItems = [
    { path: '/admin', icon: '🎨', label: 'Theme' },
    { path: '/admin/content', icon: '📄', label: 'Content' },
    { path: '/admin/media', icon: '🖼', label: 'Media' },
    { path: '/admin/settings', icon: '⚙', label: 'Settings' },
  ]

  const styles = {
    container: {
      display: 'flex',
      minHeight: '100vh',
      background: '#0f172a'
    },
    sidebar: {
      width: '260px',
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      borderRight: '1px solid rgba(255,255,255,0.1)',
      display: 'flex',
      flexDirection: 'column',
      position: 'fixed',
      height: '100vh',
      zIndex: 50,
      transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
      transition: 'transform 0.3s',
      '@media (min-width: 1024px)': {
        position: 'static',
        transform: 'translateX(0)'
      }
    },
    sidebarHeader: {
      padding: '24px',
      borderBottom: '1px solid rgba(255,255,255,0.1)'
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    nav: {
      flex: 1,
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    navItem: (isActive) => ({
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      borderRadius: '12px',
      textDecoration: 'none',
      color: isActive ? '#6366f1' : 'rgba(255,255,255,0.6)',
      background: isActive ? 'rgba(99,102,241,0.1)' : 'transparent',
      transition: 'all 0.3s',
      fontWeight: 500
    }),
    sidebarFooter: {
      padding: '16px',
      borderTop: '1px solid rgba(255,255,255,0.1)'
    },
    logoutBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      borderRadius: '12px',
      border: 'none',
      background: 'transparent',
      color: '#ef4444',
      cursor: 'pointer',
      width: '100%',
      fontSize: '1rem',
      fontWeight: 500
    },
    main: {
      flex: 1,
      marginLeft: '0',
      overflow: 'auto',
      '@media (min-width: 1024px)': {
        marginLeft: '260px'
      }
    },
    mobileHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 24px',
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255,255,255,0.1)',
      '@media (min-width: 1024px)': {
        display: 'none'
      }
    },
    mobileLogo: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    menuBtn: {
      background: 'none',
      border: 'none',
      color: 'white',
      fontSize: '1.5rem',
      cursor: 'pointer'
    },
    content: {
      padding: '24px',
      maxWidth: '1200px',
      margin: '0 auto',
      '@media (min-width: 1024px)': {
        padding: '40px'
      }
    },
    overlay: {
      display: sidebarOpen ? 'block' : 'none',
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      zIndex: 40,
      '@media (min-width: 1024px)': {
        display: 'none'
      }
    }
  }

  return (
    <div style={styles.container}>
      {/* Mobile Overlay */}
      <div style={styles.overlay} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <h1 style={styles.logo}>Admin</h1>
        </div>

        <nav style={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => styles.navItem(isActive)}
              onClick={() => setSidebarOpen(false)}
            >
              <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={styles.sidebarFooter}>
          <button onClick={handleLogout} style={styles.logoutBtn}>
            <span>🚪</span>
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        {/* Mobile Header */}
        <header style={styles.mobileHeader}>
          <h1 style={styles.mobileLogo}>Admin</h1>
          <button onClick={() => setSidebarOpen(true)} style={styles.menuBtn}>
            ☰
          </button>
        </header>

        <div style={styles.content}>
          <Routes>
            <Route path="/" element={<ThemeEditor />} />
            <Route path="/content" element={<ContentEditor />} />
            <Route path="/media" element={<MediaManager />} />
            <Route path="/settings" element={<SiteSettings />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard
