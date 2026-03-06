import { useState, useEffect } from 'react'
import { HexColorPicker } from 'react-colorful'
import { useTheme } from '../../context/ThemeContext'

const ThemeEditor = () => {
  const { settings, updateSettings, loading } = useTheme()
  const [theme, setTheme] = useState(null)
  const [saving, setSaving] = useState(false)
  const [activeColor, setActiveColor] = useState('primary')

  useEffect(() => {
    if (settings?.theme) {
      setTheme(settings.theme)
    }
  }, [settings])

  const handleColorChange = (color) => {
    const colorMap = {
      primary: 'primaryColor',
      secondary: 'secondaryColor',
      accent: 'accentColor',
      background: 'backgroundColor',
      surface: 'surfaceColor',
      text: 'textColor'
    }
    
    setTheme(prev => ({
      ...prev,
      [colorMap[activeColor]]: color
    }))
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateSettings({ theme })
      alert('Theme updated successfully!')
    } catch (error) {
      alert('Failed to update theme')
    } finally {
      setSaving(false)
    }
  }

  const colorOptions = [
    { key: 'primary', label: 'Primary', color: theme?.primaryColor || '#6366f1' },
    { key: 'secondary', label: 'Secondary', color: theme?.secondaryColor || '#8b5cf6' },
    { key: 'accent', label: 'Accent', color: theme?.accentColor || '#f59e0b' },
    { key: 'background', label: 'Background', color: theme?.backgroundColor || '#0f172a' },
    { key: 'surface', label: 'Surface', color: theme?.surfaceColor || '#1e293b' },
    { key: 'text', label: 'Text', color: theme?.textColor || '#f8fafc' },
  ]

  if (!theme) return <div style={{ color: 'white', textAlign: 'center', padding: '40px' }}>Loading...</div>

  const currentColor = theme[`${activeColor}Color`]

  const styles = {
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px',
      flexWrap: 'wrap',
      gap: '15px'
    },
    title: {
      fontSize: '2rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '5px'
    },
    subtitle: {
      color: 'rgba(255,255,255,0.6)',
      fontSize: '0.875rem'
    },
    buttonGroup: {
      display: 'flex',
      gap: '10px'
    },
    btn: {
      padding: '10px 20px',
      borderRadius: '10px',
      border: 'none',
      fontSize: '0.875rem',
      fontWeight: 600,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    btnSecondary: {
      background: 'rgba(255,255,255,0.1)',
      color: 'white'
    },
    btnPrimary: {
      background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
      color: 'white'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '24px',
      '@media (min-width: 1024px)': {
        gridTemplateColumns: '1fr 2fr'
      }
    },
    card: {
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid rgba(255,255,255,0.1)'
    },
    cardTitle: {
      fontSize: '1.125rem',
      fontWeight: 600,
      color: 'white',
      marginBottom: '20px'
    },
    colorGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '10px',
      marginBottom: '20px'
    },
    colorBtn: (isActive) => ({
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '10px',
      borderRadius: '10px',
      border: 'none',
      background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
      cursor: 'pointer',
      color: 'white',
      fontSize: '0.875rem'
    }),
    colorDot: (color) => ({
      width: '24px',
      height: '24px',
      borderRadius: '50%',
      background: color,
      border: '2px solid rgba(255,255,255,0.2)'
    }),
    hexInput: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginTop: '15px'
    },
    input: {
      flex: 1,
      padding: '10px',
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.1)',
      background: 'rgba(255,255,255,0.05)',
      color: 'white',
      fontSize: '0.875rem',
      textTransform: 'uppercase'
    },
    previewBox: {
      borderRadius: '15px',
      padding: '30px',
      marginBottom: '20px'
    },
    previewCard: {
      borderRadius: '10px',
      padding: '20px',
      marginBottom: '20px'
    },
    previewTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      marginBottom: '10px'
    },
    previewText: {
      opacity: 0.7,
      lineHeight: 1.6
    },
    buttonRow: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap'
    },
    previewBtn: (bg, color) => ({
      padding: '12px 24px',
      borderRadius: '10px',
      border: 'none',
      fontWeight: 600,
      cursor: 'pointer',
      background: bg,
      color: color
    }),
    optionRow: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px',
      marginTop: '20px'
    },
    optionGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    },
    optionLabel: {
      color: 'rgba(255,255,255,0.8)',
      fontSize: '0.875rem'
    },
    select: {
      padding: '10px',
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.1)',
      background: 'rgba(255,255,255,0.05)',
      color: 'white',
      fontSize: '0.875rem'
    },
    checkboxRow: {
      display: 'flex',
      gap: '20px',
      marginTop: '15px'
    },
    checkbox: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      color: 'rgba(255,255,255,0.8)',
      cursor: 'pointer'
    }
  }

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Theme Editor</h2>
          <p style={styles.subtitle}>Customize your landing page colors and styles</p>
        </div>
        <div style={styles.buttonGroup}>
          <button 
            onClick={() => window.open('/', '_blank')}
            style={{...styles.btn, ...styles.btnSecondary}}
          >
            👁 Preview
          </button>
          <button 
            onClick={handleSave}
            disabled={saving}
            style={{...styles.btn, ...styles.btnPrimary, opacity: saving ? 0.7 : 1}}
          >
            💾 {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div style={styles.grid}>
        {/* Color Picker */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Color Palette</h3>
          
          <div style={styles.colorGrid}>
            {colorOptions.map((option) => (
              <button
                key={option.key}
                onClick={() => setActiveColor(option.key)}
                style={styles.colorBtn(activeColor === option.key)}
              >
                <span style={styles.colorDot(option.color)} />
                <span>{option.label}</span>
              </button>
            ))}
          </div>

          <HexColorPicker 
            color={currentColor} 
            onChange={handleColorChange}
            style={{ width: '100%', height: '200px' }}
          />
          
          <div style={styles.hexInput}>
            <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>Hex:</span>
            <input 
              type="text" 
              value={currentColor}
              onChange={(e) => handleColorChange(e.target.value)}
              style={styles.input}
            />
          </div>
        </div>

        {/* Preview */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Live Preview</h3>
          
          <div style={{
            ...styles.previewBox,
            background: theme.backgroundColor
          }}>
            <div style={{
              ...styles.previewCard,
              background: theme.surfaceColor
            }}>
              <h4 style={{
                ...styles.previewTitle,
                color: theme.textColor
              }}>
                Sample Heading
              </h4>
              <p style={{
                ...styles.previewText,
                color: theme.textColor
              }}>
                This is how your text will look on the surface background.
              </p>
            </div>

            <div style={styles.buttonRow}>
              <button style={styles.previewBtn(theme.primaryColor, 'white')}>
                Primary
              </button>
              <button style={styles.previewBtn(theme.secondaryColor, 'white')}>
                Secondary
              </button>
              <button style={styles.previewBtn(theme.accentColor, 'black')}>
                Accent
              </button>
            </div>
          </div>

          <div style={styles.optionRow}>
            <div style={styles.optionGroup}>
              <label style={styles.optionLabel}>Border Radius</label>
              <select 
                value={theme.borderRadius || '16px'}
                onChange={(e) => setTheme({...theme, borderRadius: e.target.value})}
                style={styles.select}
              >
                <option value="0px" style={{background: '#1e293b'}}>None</option>
                <option value="8px" style={{background: '#1e293b'}}>Small</option>
                <option value="16px" style={{background: '#1e293b'}}>Medium</option>
                <option value="24px" style={{background: '#1e293b'}}>Large</option>
              </select>
            </div>
            
            <div style={styles.optionGroup}>
              <label style={styles.optionLabel}>Font Family</label>
              <select 
                value={theme.fontFamily || 'Inter'}
                onChange={(e) => setTheme({...theme, fontFamily: e.target.value})}
                style={styles.select}
              >
                <option value="Inter" style={{background: '#1e293b'}}>Inter</option>
                <option value="Roboto" style={{background: '#1e293b'}}>Roboto</option>
                <option value="Poppins" style={{background: '#1e293b'}}>Poppins</option>
              </select>
            </div>
          </div>

          <div style={styles.checkboxRow}>
            <label style={styles.checkbox}>
              <input 
                type="checkbox"
                checked={theme.glassEffect !== false}
                onChange={(e) => setTheme({...theme, glassEffect: e.target.checked})}
                style={{ width: '18px', height: '18px' }}
              />
              <span>Enable Glass Effects</span>
            </label>
            
            <label style={styles.checkbox}>
              <input 
                type="checkbox"
                checked={theme.animations !== false}
                onChange={(e) => setTheme({...theme, animations: e.target.checked})}
                style={{ width: '18px', height: '18px' }}
              />
              <span>Enable Animations</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ThemeEditor
