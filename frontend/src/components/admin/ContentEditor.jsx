import { useState, useEffect } from 'react'
import axios from 'axios'

const ContentEditor = () => {
  const [sections, setSections] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState(null)
  const [editData, setEditData] = useState({})
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/content`)
      setSections(data)
    } catch (error) {
      console.error('Failed to fetch content:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleVisibility = async (section) => {
    try {
      const token = localStorage.getItem('token')
      const updated = { ...section, visible: !section.visible }
      await axios.put(`${API_URL}/content/${section._id}`, updated, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchContent()
    } catch (error) {
      alert('Failed to update visibility')
    }
  }

  const startEditing = (section) => {
    setEditingId(section._id)
    setEditData(section.data || {})
  }

  const saveEditing = async (section) => {
    try {
      const token = localStorage.getItem('token')
      await axios.put(`${API_URL}/content/${section._id}`, {
        ...section,
        data: editData
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setEditingId(null)
      fetchContent()
    } catch (error) {
      alert('Failed to save changes')
    }
  }

  const addSection = async () => {
    try {
      const token = localStorage.getItem('token')
      await axios.post(`${API_URL}/content`, {
        section: 'new-section',
        order: sections.length,
        visible: true,
        data: {
          title: 'New Section',
          description: 'Add your content here'
        }
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchContent()
    } catch (error) {
      alert('Failed to add section')
    }
  }

  const deleteSection = async (id) => {
    if (!confirm('Are you sure?')) return
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`${API_URL}/content/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      fetchContent()
    } catch (error) {
      alert('Failed to delete')
    }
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
    list: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    item: {
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      border: '1px solid rgba(255,255,255,0.1)',
      overflow: 'hidden'
    },
    itemHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px',
      borderBottom: (editing) => editing ? '1px solid rgba(255,255,255,0.1)' : 'none'
    },
    itemInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    dragHandle: {
      color: 'rgba(255,255,255,0.4)',
      cursor: 'move',
      fontSize: '1.25rem'
    },
    itemTitle: {
      fontWeight: 600,
      color: 'white',
      textTransform: 'capitalize'
    },
    itemMeta: {
      fontSize: '0.875rem',
      color: 'rgba(255,255,255,0.5)',
      marginTop: '4px'
    },
    actions: {
      display: 'flex',
      gap: '8px'
    },
    actionBtn: (color) => ({
      padding: '8px',
      borderRadius: '8px',
      border: 'none',
      background: 'transparent',
      color: color,
      cursor: 'pointer',
      fontSize: '1rem'
    }),
    editForm: {
      padding: '20px',
      background: 'rgba(0,0,0,0.2)'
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
      minHeight: '100px',
      resize: 'vertical',
      boxSizing: 'border-box',
      fontFamily: 'inherit'
    }
  }

  if (loading) return <div style={{ color: 'white', textAlign: 'center', padding: '40px' }}>Loading...</div>

  return (
    <div>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Content Editor</h2>
          <p style={styles.subtitle}>Manage your landing page sections</p>
        </div>
        <button onClick={addSection} style={styles.btn}>
          + Add Section
        </button>
      </div>

      <div style={styles.list}>
        {sections.map((section) => (
          <div key={section._id} style={styles.item}>
            <div style={styles.itemHeader}>
              <div style={styles.itemInfo}>
                <span style={styles.dragHandle}>⋮⋮</span>
                <div>
                  <div style={styles.itemTitle}>{section.section}</div>
                  <div style={styles.itemMeta}>Order: {section.order} | {section.visible ? 'Visible' : 'Hidden'}</div>
                </div>
              </div>
              
              <div style={styles.actions}>
                <button
                  onClick={() => toggleVisibility(section)}
                  style={styles.actionBtn(section.visible ? '#22c55e' : 'rgba(255,255,255,0.4)')}
                >
                  {section.visible ? '👁' : '🙈'}
                </button>
                
                {editingId === section._id ? (
                  <button
                    onClick={() => saveEditing(section)}
                    style={styles.actionBtn('#22c55e')}
                  >
                    ✓
                  </button>
                ) : (
                  <button
                    onClick={() => startEditing(section)}
                    style={styles.actionBtn('#3b82f6')}
                  >
                    ✎
                  </button>
                )}
                
                <button
                  onClick={() => deleteSection(section._id)}
                  style={styles.actionBtn('#ef4444')}
                >
                  🗑
                </button>
              </div>
            </div>

            {editingId === section._id && (
              <div style={styles.editForm}>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Title</label>
                  <input
                    type="text"
                    value={editData.title || ''}
                    onChange={(e) => setEditData({...editData, title: e.target.value})}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Subtitle</label>
                  <input
                    type="text"
                    value={editData.subtitle || ''}
                    onChange={(e) => setEditData({...editData, subtitle: e.target.value})}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Description</label>
                  <textarea
                    value={editData.description || ''}
                    onChange={(e) => setEditData({...editData, description: e.target.value})}
                    style={styles.textarea}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Button Text</label>
                  <input
                    type="text"
                    value={editData.buttonText || ''}
                    onChange={(e) => setEditData({...editData, buttonText: e.target.value})}
                    style={styles.input}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ContentEditor
