import { useTheme } from '../../context/ThemeContext'

const Hero = () => {
  const { settings } = useTheme()
  const branding = settings?.branding || {}
  const theme = settings?.theme || {}

  const primaryColor = theme.primaryColor || '#6366f1'
  const secondaryColor = theme.secondaryColor || '#8b5cf6'
  const textColor = theme.textColor || '#f8fafc'

  const styles = {
    section: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '80px 20px 20px',
      position: 'relative',
      overflow: 'hidden',
      background: `linear-gradient(135deg, ${theme.backgroundColor || '#0f172a'} 0%, ${theme.surfaceColor || '#1e293b'} 100%)`
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      textAlign: 'center',
      position: 'relative',
      zIndex: 2
    },
    badge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 16px',
      background: 'rgba(255,255,255,0.1)',
      backdropFilter: 'blur(10px)',
      borderRadius: '50px',
      marginBottom: '30px',
      border: '1px solid rgba(255,255,255,0.2)'
    },
    badgeDot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: theme.accentColor || '#f59e0b'
    },
    title: {
      fontSize: 'clamp(2.5rem, 5vw, 4rem)',
      fontWeight: 'bold',
      marginBottom: '20px',
      lineHeight: 1.2,
      color: textColor
    },
    gradientText: {
      background: `linear-gradient(to right, ${primaryColor}, ${secondaryColor})`,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    subtitle: {
      fontSize: '1.25rem',
      color: textColor,
      opacity: 0.7,
      maxWidth: '600px',
      margin: '0 auto 40px',
      lineHeight: 1.6
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    btnPrimary: {
      padding: '15px 30px',
      borderRadius: '50px',
      border: 'none',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      background: `linear-gradient(to right, ${primaryColor}, ${secondaryColor})`,
      color: 'white',
      transition: 'all 0.3s ease'
    },
    btnSecondary: {
      padding: '15px 30px',
      borderRadius: '50px',
      border: '1px solid rgba(255,255,255,0.2)',
      fontSize: '1rem',
      fontWeight: '600',
      cursor: 'pointer',
      background: 'rgba(255,255,255,0.1)',
      backdropFilter: 'blur(10px)',
      color: 'white',
      transition: 'all 0.3s ease'
    },
    previewBox: {
      marginTop: '60px',
      padding: '20px',
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      border: '1px solid rgba(255,255,255,0.1)'
    },
    previewInner: {
      aspectRatio: '16/9',
      background: theme.surfaceColor || '#1e293b',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }

  return (
    <section id="home" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.badge}>
          <span style={styles.badgeDot}></span>
          <span style={{ fontSize: '0.875rem' }}>Now Available v2.0</span>
        </div>
        
        <h1 style={styles.title}>
          {branding.siteName || 'Ultra Premium'}
          <br />
          <span style={styles.gradientText}>
            {branding.tagline || 'Next Generation'}
          </span>
        </h1>
        
        <p style={styles.subtitle}>
          Create stunning, high-converting landing pages with our powerful CMS. 
          Customize everything from colors to content in real-time.
        </p>
        
        <div style={styles.buttonGroup}>
          <button 
            style={styles.btnPrimary}
            onMouseEnter={(e) => {
              e.target.style.transform = 'scale(1.05)'
              e.target.style.boxShadow = `0 10px 30px ${primaryColor}40`
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'scale(1)'
              e.target.style.boxShadow = 'none'
            }}
          >
            Get Started →
          </button>
          <button style={styles.btnSecondary}>
            ▶ Watch Demo
          </button>
        </div>

        <div style={styles.previewBox}>
          <div style={styles.previewInner}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
                margin: '0 auto 15px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px'
              }}>
                ▶
              </div>
              <p style={{ color: textColor, opacity: 0.6 }}>Preview Dashboard</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
