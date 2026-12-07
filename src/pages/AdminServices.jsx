import { useState, useEffect } from 'react'

const API = 'http://127.0.0.1:8000/api/services/'

export default function AdminServices() {
  const [services, setServices] = useState([])
  const [name, setName] = useState('')
  const [duration, setDuration] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('Grooming')
  const [description, setDescription] = useState('')

  const input = { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', marginTop: '5px' }

  // Backend se services lana
  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.log(err))
  }, [])

  // Nayi service Backend me save karna
  const handleAdd = async () => {
    if (!name) return alert('Naam likho!')

    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name,
        price: parseInt(price) || 0,
        duration: duration + ' min',
        category: category,
        description: description
      })
    })
    const data = await res.json()
    setServices([...services, data])
    setName(''); setDuration(''); setPrice(''); setDescription('')
    alert('Service save ho gayi!')
  }

  const handleDelete = async (id) => {
    await fetch(API + id + '/', { method: 'DELETE' })
    setServices(services.filter(s => s.id !== id))
  }

  return (
    <div style={{ flex: 1, padding: '25px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h2>Page 8 • Service Management & Appointment Management</h2>
        <div><button>🔍</button> <button>🔔</button> <button>📤 Export CSV</button></div>
      </div>

      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 1, background: 'white', padding: '20px', borderRadius: '12px' }}>
          <h3>Add New Service +</h3>
          <p><b>Service Name</b></p>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Haircut" style={input} />

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <div style={{ flex: 1 }}><b>Duration (min)</b><input value={duration} onChange={e => setDuration(e.target.value)} placeholder="30" style={input} /></div>
            <div style={{ flex: 1 }}><b>Price ($)</b><input value={price} onChange={e => setPrice(e.target.value)} placeholder="25" style={input} /></div>
          </div>

          <p style={{ marginTop: '10px' }}><b>Category</b></p>
          <select value={category} onChange={e => setCategory(e.target.value)} style={input}>
            <option>Grooming</option>
            <option>Wellness</option>
            <option>Hair</option>
            <option>Skincare</option>
          </select>

          <p style={{ marginTop: '10px' }}><b>Description</b></p>
          <input value={description} onChange={e => setDescription(e.target.value)} placeholder="Brief description..." style={input} />

          <button onClick={handleAdd} style={{ marginTop: '15px', width: '100%', padding: '12px', background: '#6c5ce7', color: 'white', border: 'none', borderRadius: '8px' }}>
            Add Service
          </button>
        </div>

        <div style={{ flex: 1.3, background: 'white', padding: '20px', borderRadius: '12px' }}>
          <h3>All Services ({services.length})</h3>
          {services.map(s => (
            <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', borderBottom: '1px solid #eee' }}>
              <div>
                <b>{s.name}</b> <span style={{ color: '#888' }}>• {s.category}</span>
                <div style={{ fontSize: '13px', color: '#666' }}>{s.duration} • Rs.{s.price}</div>
              </div>
              <button onClick={() => handleDelete(s.id)} style={{ background: '#ff7675', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 10px' }}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}