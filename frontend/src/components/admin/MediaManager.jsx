import { useState, useEffect, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import axios from 'axios'

const MediaManager = () => {
  const [media, setMedia] = useState([])
  const [uploading, setUploading] = useState(false)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

  useEffect(() => {
    fetchMedia()
  }, [])

  const fetchMedia = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/media`)
      setMedia(data)
    } catch (error) {
      console.error('Failed to fetch media:', error)
    }
  }

  const onDrop = useCallback(async (acceptedFiles) => {
    setUploading(true)
    const token = localStorage.getItem('token')

    for (const file of acceptedFiles) {
      const formData = new FormData()
      formData.append('file', file)

      try {
        await axios.post(`${API_URL}/upload`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`
          }
        })
      } catch (error) {
        console.error('Upload failed:', error)
      }
    }

    await fetchMedia()
    setUploading(false)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.webp'],
      'video/*': ['.mp4', '.webm', '.mov']
    }
  })

  const copyUrl = (path) => {
    const fullUrl = `${API_URL.replace('/api', '')}${path}`
    navigator.clipboard.writeText(fullUrl)
    alert('URL copied: ' + fullUrl)
  }

  const styles = {
    header: {
      marginBottom: '30px'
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
    dropzone: {
      border: '2px dashed',
      borderColor: isDragActive ? '#6366f1' : 'rgba(255,255,255,0.2)',
      borderRadius: '20px',
      padding: '60px 20px',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.3s',
      background: isDragActive ? 'rgba(99,102,241,0.1)' : 'transparent',
      marginBottom: '30px'
    },
    dropzoneIcon: {
      fontSize: '3rem',
      marginBottom: '15px',
      opacity: 0.5
    },
    dropzoneText: {
      color: 'white',
      fontSize: '1.125rem',
      marginBottom: '5px'
    },
    dropzoneHint: {
      color: 'rgba(255,255,255,0.5)',
      fontSize: '0.875rem'
    },
    uploading: {
      textAlign: 'center',
      padding: '20px',
      color: 'rgba(255,255,255,0.6)'
    },
    spinner: {
      width: '40px',
      height: '40px',
      border: '3px solid rgba(99,102,241,0.3)',
      borderTop: '3px solid #6366f1',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
      margin: '0 auto 15px'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
      gap: '20px'
    },
    mediaItem: {
      aspectRatio: '1',
      borderRadius: '12px',
      overflow: 'hidden',
      position: 'relative',
      background: 'rgba(255,255,255,0.05)',
      border: '1px solid rgba(255,255,255,0.1)',
      cursor: 'pointer'
    },
    mediaThumb: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    mediaOverlay: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.8)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: 0,
      transition: 'opacity 0.3s',
      padding: '10px'
    },
    mediaItemHover: {
      opacity: 1
    },
    mediaName: {
      color: 'white',
      fontSize: '0.75rem',
      textAlign: 'center',
      wordBreak: 'break-all',
      marginBottom: '5px'
    },
    mediaSize: {
      color: 'rgba(255,255,255,0.6)',
      fontSize: '0.625rem'
    },
    empty: {
      textAlign: 'center',
      padding: '60px 20px',
      color: 'rgba(255,255,255,0.4)'
    },
    emptyIcon: {
      fontSize: '4rem',
      marginBottom: '15px',
      opacity: 0.3
    }
  }

  return (
    <div>
      <div style={styles.header}>
        <h2 style={styles.title}>Media Library</h2>
        <p style={styles.subtitle}>Upload and manage images and videos</p>
      </div>

      <div {...getRootProps()} style={styles.dropzone}>
        <input {...getInputProps()} />
        <div style={styles.dropzoneIcon}>☁</div>
        <p style={styles.dropzoneText}>
          {isDragActive ? 'Drop files here...' : 'Drag & drop files here'}
        </p>
        <p style={styles.dropzoneHint}>or click to select files</p>
        <p style={{...styles.dropzoneHint, fontSize: '0.75rem', marginTop: '10px'}}>
          Supports: PNG, JPG, GIF, SVG, MP4, WebM
        </p>
      </div>

      {uploading && (
        <div style={styles.uploading}>
          <div style={styles.spinner} />
          <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          <p>Uploading...</p>
        </div>
      )}

      <div style={styles.grid}>
        {media.map((item) => (
          <div 
            key={item._id} 
            style={styles.mediaItem}
            onClick={() => copyUrl(item.path)}
            onMouseEnter={(e) => {
              e.currentTarget.querySelector('.overlay').style.opacity = '1'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.querySelector('.overlay').style.opacity = '0'
            }}
          >
            {item.type?.startsWith('image/') ? (
              <img
                src={`${API_URL.replace('/api', '')}${item.path}`}
                alt={item.originalName}
                style={styles.mediaThumb}
              />
            ) : (
              <div style={{
                ...styles.mediaThumb,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '3rem'
              }}>
                🎬
              </div>
            )}
            
            <div className="overlay" style={styles.mediaOverlay}>
              <span style={{ fontSize: '1.5rem', marginBottom: '10px' }}>📋</span>
              <p style={styles.mediaName}>{item.originalName}</p>
              <p style={styles.mediaSize}>{(item.size / 1024).toFixed(1)} KB</p>
            </div>
          </div>
        ))}
      </div>

      {media.length === 0 && !uploading && (
        <div style={styles.empty}>
          <div style={styles.emptyIcon}>🖼</div>
          <p>No media files uploaded yet</p>
        </div>
      )}
    </div>
  )
}

export default MediaManager
