function Services({ go }) {
  const list = [
    { icon: '✚', bg: '#dbe7ff', name: 'Doctor Consultation', desc: 'General consultation with licensed doctor', price: '₹500', color: '#1e2a9a' },
    { icon: '🦷', bg: '#c9ead6', name: 'Dentist', desc: 'Dental checkup, cleaning & consultation', price: '₹700', color: '#14532d' },
    { icon: '✂️', bg: '#fbcaca', name: 'Salon', desc: 'Haircut, styling & grooming', price: '₹300', color: '#ec4899' },
  ]
  return (
    <div style={{ minHeight: '100vh', background: '#eef1f7', fontFamily: 'sans-serif', paddingBottom: '30px' }}>
      <div style={{ maxWidth: '850px', margin: '0 auto', padding: '20px' }}>
        <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '18px 25px' }}>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}><span onClick={() => go('home')} style={{ fontSize: '30px', cursor: 'pointer' }}>←</span><span style={{ fontSize: '38px', fontWeight: 'bold' }}>Services</span></div>
            <div style={{ fontSize: '28px' }}>👤 🔔</div>
          </div>
          <div style={{ background: '#f2f3f5', padding: '15px 25px' }}><div>Page 2 • Service List</div><div>Select a service to view details or book an appointment</div></div>
        </div>
        {list.map((s, i) => (
          <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '22px', marginTop: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ background: s.bg, width: '85px', height: '85px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '45px' }}>{s.icon}</div>
            <div style={{ flex: 1 }}><div style={{ fontSize: '26px' }}>{s.name}</div><div>{s.desc}</div><div style={{ fontSize: '24px', fontWeight: 'bold', color: s.color }}>{s.price}</div></div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={() => go('details')} style={{ padding: '11px 24px', borderRadius: '8px', cursor: 'pointer' }}>Details</button>
              <button onClick={() => go('details')} style={{ background: '#2b4de0', color: 'white', border: 'none', padding: '11px 28px', borderRadius: '8px', cursor: 'pointer' }}>Book</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Services