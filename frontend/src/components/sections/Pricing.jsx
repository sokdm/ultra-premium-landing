import { useTheme } from '../../context/ThemeContext'

const plans = [
  { name: 'Starter', price: '0', period: 'forever', features: ['1 Landing Page', 'Basic Customization', 'Community Support'] },
  { name: 'Pro', price: '29', period: 'month', features: ['Unlimited Pages', 'Advanced Theming', 'Priority Support', 'Custom Domain'], highlighted: true },
  { name: 'Enterprise', price: '99', period: 'month', features: ['Everything in Pro', 'White Label', 'API Access', 'Dedicated Server'] }
]

const Pricing = () => {
  const { settings } = useTheme()
  const theme = settings?.theme || {}
  const textColor = theme.textColor || '#f8fafc'

  const styles = {
    section: {
      padding: '100px 20px',
      background: `linear-gradient(to bottom, ${theme.backgroundColor || '#0f172a'}, ${theme.surfaceColor || '#1e293b'})`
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
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '30px',
      maxWidth: '1000px',
      margin: '0 auto'
    },
    card: (highlighted) => ({
      padding: '40px 30px',
      borderRadius: '20px',
      background: highlighted ? `linear-gradient(135deg, ${theme.primaryColor || '#6366f1'}20, ${theme.secondaryColor || '#8b5cf6'}20)` : 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      border: `2px solid ${highlighted ? theme.primaryColor || '#6366f1' : 'rgba(255,255,255,0.1)'}`,
      transform: highlighted ? 'scale(1.05)' : 'scale(1)',
      position: 'relative'
    }),
    planName: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '10px',
      color: textColor
    },
    price: {
      fontSize: '3rem',
      fontWeight: 'bold',
      color: textColor,
      marginBottom: '20px'
    },
    feature: {
      padding: '10px 0',
      borderBottom: '1px solid rgba(255,255,255,0.1)',
      color: textColor,
      opacity: 0.8
    },
    button: (highlighted) => ({
      width: '100%',
      padding: '15px',
      borderRadius: '10px',
      border: 'none',
      marginTop: '30px',
      fontSize: '1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      background: highlighted ? `linear-gradient(to right, ${theme.primaryColor || '#6366f1'}, ${theme.secondaryColor || '#8b5cf6'})` : 'rgba(255,255,255,0.1)',
      color: 'white'
    })
  }

  return (
    <section id="pricing" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>
            Simple <span style={styles.gradientText}>Pricing</span>
          </h2>
        </div>

        <div style={styles.grid}>
          {plans.map((plan, index) => (
            <div key={index} style={styles.card(plan.highlighted)}>
              {plan.highlighted && (
                <div style={{
                  position: 'absolute',
                  top: '-15px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  padding: '5px 20px',
                  borderRadius: '20px',
                  background: `linear-gradient(to right, ${theme.primaryColor || '#6366f1'}, ${theme.secondaryColor || '#8b5cf6'})`,
                  color: 'white',
                  fontSize: '0.875rem',
                  fontWeight: 'bold'
                }}>
                  Most Popular
                </div>
              )}
              <h3 style={styles.planName}>{plan.name}</h3>
              <div style={styles.price}>
                ${plan.price}<span style={{ fontSize: '1rem', opacity: 0.6 }}>/{plan.period}</span>
              </div>
              {plan.features.map((feature, i) => (
                <div key={i} style={styles.feature}>✓ {feature}</div>
              ))}
              <button style={styles.button(plan.highlighted)}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Pricing
