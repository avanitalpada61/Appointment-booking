function Home({ go }) {
  return (
    <div style={{ minHeight: '100vh', background: '#eef1f6', fontFamily: 'sans-serif' }}>
      <div style={{ background: '#0b5ed7', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '22px', fontWeight: 'bold' }}>Appointment Booking System <span style={{ background: 'rgba(255,255,255,0.2)', fontSize: '13px', padding: '5px 12px', borderRadius: '20px', fontWeight: 'normal' }}>GROUP 23</span></div>
        <div style={{ display: 'flex', gap: '28px', alignItems: 'center', fontSize: '18px' }}>
          <span onClick={() => go('home')} style={{ cursor: 'pointer', textDecoration: 'underline' }}>Home</span>
    <span onClick={() => go('services')} style={{ cursor: 'pointer' }}>Services</span>
    <span onClick={() => go('appointments')} style={{ cursor: 'pointer' }}>Appointments</span>
    <span onClick={() => go('support')} style={{ cursor: 'pointer' }}>Support</span>
    <span onClick={() => go('users')} style={{ cursor: 'pointer' }}>👤 User ⌄</span>
        </div>
      </div>
      <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '30px 20px' }}>
        <div style={{ background: 'white', borderRadius: '14px', padding: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ color: '#0a2540', margin: '0 0 12px 0', fontSize: '35px' }}>Welcome to Appointment Booking</h1>
            <p style={{ fontSize: '18px' }}>Book, manage, and track your appointments all in one place.<br />Get started by exploring available services.</p>
            <div style={{ display: 'flex', gap: '14px' }}>
              <button onClick={() => go('services')} style={{ background: '#0b5ed7', color: 'white', border: 'none', padding: '13px 24px', borderRadius: '8px', fontSize: '17px', cursor: 'pointer' }}>View Services →</button>
              <button onClick={() => go('appointments')} style={{ padding: '13px 24px', borderRadius: '8px', fontSize: '17px', cursor: 'pointer' }}>My Appointments</button>
            </div>
          </div>
          <div style={{ background: '#e7f0ff', borderRadius: '12px', padding: '20px', fontSize: '85px', textAlign: 'center' }}>📅✅<div style={{ fontSize: '13px' }}>Calendar Illustration</div></div>
        </div>
        <div style={{ display: 'flex', gap: '20px', marginTop: '28px' }}>
          <div style={{ background: 'white', flex: 1, padding: '24px', borderRadius: '14px' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Total Services</span><span>🩺</span></div><div style={{ fontSize: '62px', fontWeight: 'bold' }}>12</div><div style={{ color: 'green' }}>+2 added this month ↑</div></div>
          <div style={{ background: 'white', flex: 1, padding: '24px', borderRadius: '14px' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Upcoming Appointments</span><span>📅</span></div><div style={{ fontSize: '62px', fontWeight: 'bold' }}>3</div><div>Next: Dental Checkup • Today, 2:30 PM</div></div>
          <div style={{ background: 'white', flex: 1, padding: '24px', borderRadius: '14px' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Completed</span><span>✔</span></div><div style={{ fontSize: '62px', fontWeight: 'bold' }}>18</div><div style={{ color: 'green' }}>+5 this week ↑</div></div>
        </div>
        <h2 style={{ textAlign: 'center', marginTop: '38px' }}>Quick Actions</h2>
        <div style={{ display: 'flex', gap: '20px' }}>
          <div onClick={() => go('services')} style={{ background: 'white', flex: 1, padding: '24px', borderRadius: '14px', cursor: 'pointer' }}>📅 <b>Book New Appointment</b><br /><span>Schedule a new service now ›</span></div>
          <div onClick={() => go('services')} style={{ background: 'white', flex: 1, padding: '24px', borderRadius: '14px', cursor: 'pointer' }}>☰ <b>Browse Services</b><br /><span>View all 12 services ›</span></div>
          <div style={{ background: 'white', flex: 1, padding: '24px', borderRadius: '14px', cursor: 'pointer' }}>🕒 <b>Appointment History</b><br /><span>View past appointments ›</span></div>
        </div>
      </div>
    </div>
  )
}
export default Home