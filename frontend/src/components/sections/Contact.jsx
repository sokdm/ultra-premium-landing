import { useTheme } from '../../context/ThemeContext'

const Contact = () => {
  const { settings } = useTheme()
  const theme = settings?.theme || {}
  const textColor = theme.textColor || '#f8fafc'

  return (
    <section id="contact" style={{ padding: '100px 20px', background: theme.backgroundColor || '#0f172a' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '40px', color: textColor }}>
          Get In <span style={{
            background: `linear-gradient(to right, ${theme.primaryColor || '#6366f1'}, ${theme.secondaryColor || '#8b5cf6'})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Touch</span>
        </h2>
        
        <form style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '20px',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          <input 
            type="text" 
            placeholder="Your Name" 
            style={{
              padding: '15px 20px',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.05)',
              color: textColor,
              fontSize: '1rem'
            }}
          />
          <input 
            type="email" 
            placeholder="Your Email" 
            style={{
              padding: '15px 20px',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.05)',
              color: textColor,
              fontSize: '1rem'
            }}
          />
          <textarea 
            placeholder="Your Message" 
            rows="4"
            style={{
              padding: '15px 20px',
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'rgba(255,255,255,0.05)',
              color: textColor,
              fontSize: '1rem',
              resize: 'none'
            }}
          />
          <button style={{
            padding: '15px 30px',
            borderRadius: '50px',
            border: 'none',
            background: `linear-gradient(to right, ${theme.primaryColor || '#6366f1'}, ${theme.secondaryColor || '#8b5cf6'})`,
            color: 'white',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}>
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact
