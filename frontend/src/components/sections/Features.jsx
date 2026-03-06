import { useTheme } from '../../context/ThemeContext'

const features = [
  { icon: '🎨', title: 'Dynamic Theming', description: 'Change colors, fonts, and styles instantly from the admin panel.' },
  { icon: '⚡', title: 'Lightning Fast', description: 'Built with React and Vite for optimal performance.' },
  { icon: '🔒', title: 'Secure by Default', description: 'JWT authentication and encrypted data protection.' },
  { icon: '🌐', title: 'SEO Optimized', description: 'Meta tags, Open Graph, and structured data built-in.' },
  { icon: '📱', title: 'Fully Responsive', description: 'Perfect on every device, mobile-first approach.' },
  { icon: '✨', title: 'Premium Animations', description: 'Smooth animations and glassmorphism effects.' }
]

const Features = () => {
  const { settings } = useTheme()
  const theme = settings?.theme || {}
  const textColor = theme.textColor || '#f8fafc'

  const styles = {
    section: {
      padding: '100px 20px',
      background: theme.backgroundColor || '#0f172a'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      textAlign: 'center',
      marginBottom: '60px'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      marginBottom: '20px',
      color: textColor
    },
    gradientText: {
      background: `linear-gradient(to right, ${theme.primaryColor || '#6366f1'}, ${theme.secondaryColor || '#8b5cf6'})`,
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent'
    },
    subtitle: {
      fontSize: '1.125rem',
      color: textColor,
      opacity: 0.7,
      maxWidth: '500px',
      margin: '0 auto'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '30px'
    },
    card: {
      padding: '30px',
      borderRadius: '20px',
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.1)',
      transition: 'all 0.3s ease'
    },
    icon: {
      width: '60px',
      height: '60px',
      borderRadius: '15px',
      background: `linear-gradient(135deg, ${theme.primaryColor || '#6366f1'}, ${theme.secondaryColor || '#8b5cf6'})`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '28px',
      marginBottom: '20px'
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      marginBottom: '10px',
      color: textColor
    },
    cardDesc: {
      color: textColor,
      opacity: 0.7,
      lineHeight: 1.6
    }
  }

  return (
    <section id="features" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>
            Everything You <span style={styles.gradientText}>Need</span>
          </h2>
          <p style={styles.subtitle}>
            Powerful features to help you create stunning landing pages without writing code.
          </p>
        </div>

        <div style={styles.grid}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = `0 20px 40px ${theme.primaryColor || '#6366f1'}20`
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={styles.icon}>{feature.icon}</div>
              <h3 style={styles.cardTitle}>{feature.title}</h3>
              <p style={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
