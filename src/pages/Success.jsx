export default function Success({ go }) {
  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh', padding: '15px', fontFamily: 'Arial', textAlign: 'center' }}>
      <div style={{ background: 'white', borderRadius: '16px', padding: '40px 20px', maxWidth: '600px', margin: '40px auto', boxShadow: '0 2px 10px #eee' }}>
        <div style={{ background: '#22c55e', color: 'white', width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto', fontSize: '40px', lineHeight: '80px' }}>✓</div>
        <h1>Appointment Booked!</h1>
        <p style={{ color: 'gray' }}>Your appointment has been confirmed successfully.<br/>Details have been sent to your phone via SMS.</p>
        <div style={{ background: '#f0fdf4', padding: '15px', borderRadius: '12px', textAlign: 'left', margin: '20px 0' }}>
          <b>Dr. Sarah Johnson</b><br/>General Physician<br/>Today • 10:00 AM • ₹499
        </div>
        <button onClick={() => go('appointments')} style={{ width: '100%', background: 'white', color: '#22c55e', border: '2px solid #22c55e', padding: '14px', borderRadius: '12px', fontSize: '16px', fontWeight: 'bold', marginBottom: '10px' }}>View My Appointments →</button>
        <button onClick={() => go('home')} style={{ width: '100%', background: '#22c55e', color: 'white', border: 'none', padding: '14px', borderRadius: '12px', fontSize: '16px', fontWeight: 'bold' }}>Back to Home</button>
      </div>
    </div>
  );
}