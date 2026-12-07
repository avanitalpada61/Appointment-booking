function ServiceDetails({ go }) {
  return (
    <div style={{ minHeight: '100vh', background: '#eef1f7', fontFamily: 'sans-serif', padding: '20px 0' }}>
      <div style={{ maxWidth: '650px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ background: 'white', borderRadius: '14px', display: 'flex', justifyContent: 'space-between', padding: '18px 22px' }}>
          <span onClick={() => go('services')} style={{ fontSize: '32px', cursor: 'pointer' }}>‹</span>
          <span style={{ fontSize: '30px', fontWeight: 'bold' }}>Service Details</span><span>•••</span>
        </div>
        <div style={{ background: 'white', borderRadius: '14px', padding: '28px', marginTop: '20px' }}>
          <div style={{ display: 'flex', gap: '18px', alignItems: 'center' }}><div style={{ background: '#b8dfe2', width: '70px', height: '70px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px' }}>🩺</div><div style={{ fontSize: '32px', fontWeight: 'bold' }}>Doctor Consultation</div></div>
          <div style={{ display: 'flex', gap: '15px', marginTop: '22px' }}><span style={{ background: '#f2f3f5', padding: '11px 22px', borderRadius: '10px' }}>🕒 30 min</span><span style={{ background: '#f2f3f5', padding: '11px 22px', borderRadius: '10px' }}>🏷️ Price $500</span></div>
          <h2>Description</h2>
          <p style={{ fontSize: '18px', lineHeight: '1.55' }}>One-on-one video consultation with a licensed doctor. Get professional medical advice, discuss symptoms, receive diagnosis guidance and prescription recommendations from the comfort of your home.</p>
        </div>
        <div style={{ background: 'white', borderRadius: '14px', padding: '28px', marginTop: '20px' }}>
          <h2 style={{ marginTop: 0 }}>What's included</h2>
          <p>✓ Live video consultation with certified doctor</p>
          <p>✓ Personalized health assessment & recommendations</p>
          <p>✓ Digital prescription if required</p>
        </div>
        <button onClick={() => { alert('Book Ho Gaya!'); go('booking') }} style={{ width: '100%', background: '#22a95c', color: 'white', border: 'none', padding: '20px', borderRadius: '12px', fontSize: '27px', fontWeight: 'bold', marginTop: '22px', cursor: 'pointer' }}>Book This Service</button>
      </div>
    </div>
  )
}
export default ServiceDetails