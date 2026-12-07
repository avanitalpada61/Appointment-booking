import { useState } from 'react';

export default function EditAppointment({ go }) {
  const [name, setName] = useState('Alex Johnson');
  const [phone, setPhone] = useState('(555) 123-4567');
  const [date, setDate] = useState('2024-03-21');
  const [time, setTime] = useState('02:30 PM');

  const input = { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', background: '#f3f4f6', fontSize: '16px', boxSizing: 'border-box' };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8f9fa', fontFamily: 'Arial' }}>
      {/* LEFT MENU */}
      <div style={{ width: '220px', background: '#374151', color: 'white', padding: '20px' }}>
        <p style={{ color: '#9ca3af' }}>MENU</p>
        <p onClick={() => go('home')} style={{ cursor: 'pointer' }}>▦ Dashboard</p>
        <p onClick={() => go('appointments')} style={{ background: '#f97316', padding: '10px', borderRadius: '10px', cursor: 'pointer' }}>📅 Appointments</p>
        <p>👥 Clients</p>
        <p>📋 Services</p>
        <p>💳 Billing</p>
        <p>⚙️ Settings</p>
        <p>❓ Support</p>
        <p style={{ marginTop: '200px', color: '#9ca3af' }}>v2.1.0 • Page 7</p>
      </div>

      {/* RIGHT */}
      <div style={{ flex: 1, padding: '25px' }}>
        <p style={{ color: 'gray' }}>Appointments / Edit Appointment / Page 7</p>
        <h1 style={{ fontSize: '38px', margin: '5px 0' }}>Edit Appointment</h1>
        <p style={{ color: 'gray' }}>Make changes to the appointment details below and save to update.</p>

        <div style={{ background: 'white', borderRadius: '14px', padding: '25px', boxShadow: '0 2px 10px #eee' }}>
          <h2>Appointment Details 📅</h2>
          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ flex: 1 }}>
              <p><b>Name</b></p>
              <input value={name} onChange={e => setName(e.target.value)} style={input} />
              <p style={{ marginTop: '20px' }}><b>Date</b></p>
              <input value={date} onChange={e => setDate(e.target.value)} style={input} />
            </div>
            <div style={{ flex: 1 }}>
              <p><b>Phone</b></p>
              <input value={phone} onChange={e => setPhone(e.target.value)} style={input} />
              <p style={{ marginTop: '20px' }}><b>Time</b></p>
              <input value={time} onChange={e => setTime(e.target.value)} style={input} />
            </div>
          </div>

          <div style={{ background: '#ffedd5', borderLeft: '4px solid #f97316', padding: '12px', borderRadius: '8px', margin: '20px 0' }}>
            ⓘ Appointment is currently scheduled for tomorrow.<br />Changes will notify the client via SMS.
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button onClick={() => go('appointments')} style={{ padding: '12px 20px', borderRadius: '8px', border: '1px solid #ccc', background: 'white' }}>Cancel</button>
            <button onClick={() => { alert('Updated! - ' + name); go('appointments'); }} style={{ padding: '12px 20px', borderRadius: '8px', border: 'none', background: '#f97316', color: 'white', fontWeight: 'bold' }}>Update Appointment</button>
          </div>
        </div>
        <p style={{ color: 'gray' }}>Appointment ID: APT-0007 • Last updated: Mar 20, 2024 at 10:12 AM</p>
      </div>
    </div>
  );
}