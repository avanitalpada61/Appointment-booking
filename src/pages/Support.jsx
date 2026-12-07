export default function Support({ go }) {
  return (
    <div style={{ maxWidth: 500, margin: '20px auto', padding: 20, textAlign: 'center' }}>
      <h1>Support</h1>
      <p>Koi bhi problem ho toh hume contact karo</p>
      <div style={{ background: 'white', padding: 20, borderRadius: 12, marginTop: 20 }}>
        <p><b>Phone:</b> 9876543210</p>
        <p><b>Email:</b> support@khushi.com</p>
        <p><b>Time:</b> 9 AM - 9 PM</p>
      </div>
      <button onClick={() => go('home')} style={{ marginTop: 20, padding: 12, width: '100%', background: 'black', color: 'white', borderRadius: 10 }}>Back to Home</button>
    </div>
  );
}