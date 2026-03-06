import { useState, useEffect } from 'react'
import { useTheme } from '../../context/ThemeContext'

const SiteSettings = () => {
  const { settings, updateSettings } = useTheme()
  const [formData, setFormData] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (settings) {
      setFormData({
        branding: settings.branding || {},
        seo: settings.seo || {},
        social: settings.social || {},
        navigation: settings.navigation || []
      })
    }
  }, [settings])

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateSettings(formData)
      alert('Settings saved successfully!')
    } catch (error) {
      alert('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  const addNavItem = () => {
    setFormData({
      ...formData,
      navigation: [...(formData.navigation || []), { label: 'New Item', href: '#', visible: true }]
    })
  }

  const updateNavItem = (index, field, value) => {
    const newNav = [...formData.navigation]
    newNav[index] = { ...newNav[index], [field]: value }
    setFormData({ ...formData, navigation: newNav })
  }

  const removeNavItem = (index) => {
    const newNav = formData.navigation.filter((_, i) => i !== index)
    setFormData({ ...formData, navigation: newNav })
  }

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
    btn: {
      padding: '10px 20px',
      borderRadius: '10px',
      border: 'none',
      fontSize: '0.875rem',
      fontWeight: 600,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: 'linear-gradient(to right, #6366f1, #8b5cf6)',
      color: 'white'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '24px',
      '@media (min-width: 1024px)': {
        gridTemplateColumns: '1fr 1fr'
      }
    },
    card: {
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid rgba(255,255,255,0.1)'
    },
    cardHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '20px'
    },
    cardIcon: {
      width: '40px',
      height: '40px',
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.25rem'
    },
    cardTitle: {
      fontSize: '1.125rem',
      fontWeight: 600,
      color: 'white'
    },
    formGroup: {
      marginBottom: '16px'
    },
    label: {
      display: 'block',
      color: 'rgba(255,255,255,0.8)',
      fontSize: '0.875rem',
      marginBottom: '6px',
      fontWeight: 500
    },
    input: {
      width: '100%',
      padding: '10px 15px',
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.1)',
      background: 'rgba(255,255,255,0.05)',
      color: 'white',
      fontSize: '1rem',
      boxSizing: 'border-box'
    },
    textarea: {
      width: '100%',
      padding: '10px 15px',
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.1)',
      background: 'rgba(255,255,255,0.05)',
      color: 'white',
      fontSize: '1rem',
      minHeight: '80px',
      resize: 'vertical',
      boxSizing: 'border-box',
      fontFamily: 'inherit'
    },
    navHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '15px'
    },
    addBtn: {
      padding: '6px 12px',
      borderRadius: '6px',
      border: 'none',
      background: 'rgba(255,255,255,0.1)',
      color: 'white',
      fontSize: '0.75rem',
      cursor: 'pointer'
    },
    navItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '12px',
      background: 'rgba(255,255,255,0.05)',
      borderRadius: '10px',
      marginBottom: '10px'
    },
    navInput: {
      flex: 1,
      padding: '8px 12px',
      borderRadius: '6px',
      border: '1px solid rgba(255,255,255,0.1)',
      background: 'rgba(0,0,0,0.2)',
      color: 'white',
      fontSize: '0.875rem'
    },
    checkbox: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      color: 'rgba(255,255,255,0.8)',
      fontSize: '0.75rem',
      whiteSpace: 'nowrap'
    },
    removeBtn: {
      padding: '6px 10px',
      borderRadius: '6px',
      border: 'none',
      background: 'transparent',
      color: '#ef4444',
      cursor: 'pointer',
      fontSize: '1rem'
    },
    socialGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px'
    },
    fullWidth: {
      gridColumn: '1 / -1'
    }
  }

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Site Settings</h2>
          <p style={styles.subtitle}>Configure branding, SEO, and navigation</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={saving}
          style={{...styles.btn, opacity: saving ? 0.7 : 1}}
        >
          💾 {saving ? 'Saving...' : 'Save All'}
        </button>
      </div>

      <div style={styles.grid}>
        {/* Branding */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={{...styles.cardIcon, background: 'rgba(99,102,241,0.2)'}}>🎨</div>
            <h3 style={styles.cardTitle}>Branding</h3>
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Site Name</label>
            <input
              type="text"
              value={formData.branding?.siteName || ''}
              onChange={(e) => setFormData({
                ...formData,
                branding: { ...formData.branding, siteName: e.target.value }
              })}
              style={styles.input}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Tagline</label>
            <input
              type="text"
              value={formData.branding?.tagline || ''}
              onChange={(e) => setFormData({
                ...formData,
                branding: { ...formData.branding, tagline: e.target.value }
              })}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Logo URL</label>
            <input
              type="text"
              value={formData.branding?.logo || ''}
              onChange={(e) => setFormData({
                ...formData,
                branding: { ...formData.branding, logo: e.target.value }
              })}
              style={styles.input}
              placeholder="/uploads/logo.png"
            />
          </div>
        </div>

        {/* SEO */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={{...styles.cardIcon, background: 'rgba(139,92,246,0.2)'}}>🌐</div>
            <h3 style={styles.cardTitle}>SEO</h3>
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Page Title</label>
            <input
              type="text"
              value={formData.seo?.title || ''}
              onChange={(e) => setFormData({
                ...formData,
                seo: { ...formData.seo, title: e.target.value }
              })}
              style={styles.input}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Description</label>
            <textarea
              value={formData.seo?.description || ''}
              onChange={(e) => setFormData({
                ...formData,
                seo: { ...formData.seo, description: e.target.value }
              })}
              style={styles.textarea}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Keywords</label>
            <input
              type="text"
              value={formData.seo?.keywords || ''}
              onChange={(e) => setFormData({
                ...formData,
                seo: { ...formData.seo, keywords: e.target.value }
              })}
              style={styles.input}
              placeholder="keyword1, keyword2, keyword3"
            />
          </div>
        </div>

        {/* Navigation */}
        <div style={{...styles.card, ...styles.fullWidth}}>
          <div style={styles.navHeader}>
            <div style={styles.cardHeader}>
              <div style={{...styles.cardIcon, background: 'rgba(245,158,11,0.2)'}}>🧭</div>
              <h3 style={styles.cardTitle}>Navigation</h3>
            </div>
            <button onClick={addNavItem} style={styles.addBtn}>
              + Add Item
            </button>
          </div>
          
          <div>
            {formData.navigation?.map((item, index) => (
              <div key={index} style={styles.navItem}>
                <input
                  type="text"
                  value={item.label}
                  onChange={(e) => updateNavItem(index, 'label', e.target.value)}
                  style={styles.navInput}
                  placeholder="Label"
                />
                <input
                  type="text"
                  value={item.href}
                  onChange={(e) => updateNavItem(index, 'href', e.target.value)}
                  style={styles.navInput}
                  placeholder="#section"
                />
                <label style={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={item.visible}
                    onChange={(e) => updateNavItem(index, 'visible', e.target.checked)}
                    style={{ width: '16px', height: '16px' }}
                  />
                  <span>Show</span>
                </label>
                <button
                  onClick={() => removeNavItem(index)}
                  style={styles.removeBtn}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div style={{...styles.card, ...styles.fullWidth}}>
          <div style={styles.cardHeader}>
            <div style={{...styles.cardIcon, background: 'rgba(34,197,94,0.2)'}}>🔗</div>
            <h3 style={styles.cardTitle}>Social Links</h3>
          </div>
          
          <div style={styles.socialGrid}>
            {['twitter', 'instagram', 'linkedin', 'github'].map((platform) => (
              <div key={platform} style={styles.formGroup}>
                <label style={{...styles.label, textTransform: 'capitalize'}}>{platform}</label>
                <input
                  type="url"
                  value={formData.social?.[platform] || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    social: { ...formData.social, [platform]: e.target.value }
                  })}
                  style={styles.input}
                  placeholder={`https://${platform}.com/username`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SiteSettings
