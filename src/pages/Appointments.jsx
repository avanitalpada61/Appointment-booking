import { useState } from 'react';

export default function Appointments({ go }) {
  const [list, setList] = useState([
    { id: 1, name: 'Dr. Emily Chen - Cardiology Follow-up', date: 'Tue, Oct 22, 2024 • 10:30 AM', place: 'Downtown Clinic • Room 204', status: 'Confirmed', icon: '🩺' },
    { id: 2, name: 'Dr. Marcus Lee - Physical Therapy', date: 'Wed, Oct 23, 2024 • 2:00 PM', place: 'Sports Clinic • Room 12B', status: 'Pending', icon: '🧑‍⚕️' },
    { id: 3, name: 'Dr. Sophia Patel - Dental Cleaning', date: 'Fri, Oct 25, 2024 • 9:00 AM', place: 'SmileCare Dental • Suite 301', status: 'Confirmed', icon: '🦷' },
  ]);

  const card = { background: 'white', borderRadius: '14px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', boxShadow: '0 2px 10px #eee', fontFamily: 'Arial' };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8f9fa', fontFamily: 'Arial' }}>
      {/* LEFT MENU */}
      <div style={{ width: '220px', background: 'white', padding: '20px' }}>
        <p style={{ color: 'gray' }}>MENU</p>
        <p onClick={() => go('home')} style={{ cursor: 'pointer' }}>▦ Dashboard</p>
        <p style={{ background: '#2563eb', color: 'white', padding: '10px', borderRadius: '10px' }}>📅 Appointments</p>
        <p onClick={() => go('admin-services')} style={{ cursor: 'pointer' }}>🔧 Services</p>
        <p>🩺 Doctors</p>
        <p>💳 Billing</p>
        <p>⚙️ Settings</p>
        <p>👤 Profile</p>
        <p style={{ marginTop: '200px', color: 'gray' }}>v2.1.0</p>
      </div>

      {/* RIGHT */}
      <div style={{ flex: 1, padding: '25px' }}>
        <p style={{ color: 'gray' }}>Dashboard / Appointments / Page 6</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '38px', margin: '5px 0' }}>My Appointments</h1>
          <span style={{ background: '#2563eb', color: 'white', padding: '8px 16px', borderRadius: '20px' }}>Page 6</span>
        </div>

        <div style={{ display: 'flex', gap: '10px', margin: '15px 0' }}>
          <input placeholder="🔍 Search by doctor, date, or service..." style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} />
          <button onClick={() => go('home')} style={{ padding: '12px 15px', borderRadius: '8px', border: 'none', background: '#eee', fontWeight: 'bold' }}>📅 + New Appointment</button>
          <button style={{ padding: '12px 15px', borderRadius: '8px', border: 'none', background: '#eee' }}>🔽 Filters</button>
        </div>

        {list.map(a => (
          <div key={a.id} style={card}>
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ background: '#dbeafe', width: '55px', height: '55px', borderRadius: '50%', fontSize: '28px', textAlign: 'center', lineHeight: '55px' }}>{a.icon}</div>
              <div>
                <b style={{ fontSize: '18px' }}>{a.name}</b><br />
                <span style={{ color: '#444' }}>📅 {a.date} &nbsp; 📍 {a.place}</span><br />
                <span style={{ background: a.status === 'Confirmed' ? '#dcfce7' : '#fef3c7', color: a.status === 'Confirmed' ? '#16a34a' : '#d97706', padding: '4px 10px', borderRadius: '8px', fontSize: '13px', fontWeight: 'bold' }}>• {a.status}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button onClick={() => go('edit')} style={{ background: '#f97316', color: 'white', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 'bold' }}>✎ edit</button>
              <button onClick={() => setList(list.filter(x => x.id !== a.id))} style={{ background: '#dc2626', color: 'white', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 'bold' }}>🗑 Delete</button>
            </div>
          </div>
        ))}

        <p style={{ color: 'gray' }}>Showing {list.length} of 32 appointments</p>
        <button onClick={() => go('home')} style={{ background: 'none', border: 'none', color: '#2563eb', fontSize: '16px', cursor: 'pointer' }}>← Back to Home</button>
      </div>
    </div>
  );
}