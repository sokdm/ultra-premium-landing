import { useTheme } from '../../context/ThemeContext'

const Footer = () => {
  const { settings } = useTheme()
  const branding = settings?.branding || {}

  return (
    <footer style={{ 
      padding: '40px 20px', 
      borderTop: '1px solid rgba(255,255,255,0.1)',
      background: settings?.theme?.backgroundColor || '#0f172a'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h3 style={{ 
            fontSize: '1.5rem', 
            fontWeight: 'bold',
            background: `linear-gradient(to right, ${settings?.theme?.primaryColor || '#6366f1'}, ${settings?.theme?.secondaryColor || '#8b5cf6'})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '5px'
          }}>
            {branding.siteName || 'Ultra Premium'}
          </h3>
          <p style={{ color: 'white', opacity: 0.5, fontSize: '0.875rem' }}>
            © 2024 All rights reserved.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '15px' }}>
          {['Twitter', 'Instagram', 'LinkedIn'].map((social) => (
            <a 
              key={social}
              href="#"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textDecoration: 'none',
                fontSize: '0.75rem'
              }}
            >
              {social[0]}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
