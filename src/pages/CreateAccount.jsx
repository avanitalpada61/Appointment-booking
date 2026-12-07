import { useState } from 'react'

function CreateAccount({ go }) {
  const [step, setStep] = useState(1)
  const [showPass, setShowPass] = useState(false)
  const box = { border: '1px solid #d9dee8', borderRadius: '10px', padding: '10px 16px', display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '12px' }
  const label = { fontWeight: '600', fontSize: '13px', color: '#666' }  
  const input = { border: 'none', outline: 'none', fontSize: '17px', width: '100%' }

  return (
    <div style={{ minHeight: '100vh', background: '#dbe4f0', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '22px 55px', color: '#5a6b8a', fontSize: '19px' }}>
        <div style={{ display: 'flex', gap: 15 }}>
  <button onClick={() => go('home')}>Home</button>
  <button onClick={() => go('services')}>Services</button>
  <button onClick={() => go('appointments')}>Appointments</button>
  <button onClick={() => go('support')}>Support</button>
  <button onClick={() => go('users')}>User</button>
  </div>
      </div>
      <div style={{ background: 'white', width: '560px', maxWidth: '92%', margin: '25px auto', padding: '40px 70px', borderRadius: '15px' }}>
       <h1 style={{ textAlign: 'center', color: '#00a1a3f', margin: '0 0 8px 0', fontSize: '36px' }}></h1> 
        <p style={{ textAlign: 'center', color: '#555', fontSize: '20px' }}>Register to book your appointment</p>
        <p style={{ textAlign: 'center', fontWeight: '600' }}>Step {step} of 2</p>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
          <span style={{ background: step === 1 ? '#1a4edb' : 'white', color: step === 1 ? 'white' : '#777', border: '1px solid #aaa', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>1</span> Account Details
          <span>——</span>
          <span style={{ background: step === 2 ? '#1a4edb' : 'white', color: step === 2 ? 'white' : '#777', border: '1px solid #aaa', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>2</span> Preferences
        </div><br />
        {step === 1 ? (
          <>
            <div style={box}><span style={label}>Full Name</span><input placeholder="Full Name" style={input} /></div>
            <div style={box}><span style={label}>Email</span><input placeholder="Email" style={input} /></div>
            <div style={box}><span style={label}>Password</span><input type={showPass ? 'text' : 'password'} placeholder="Password" style={input} /><span onClick={() => setShowPass(!showPass)} style={{ cursor: 'pointer' }}>👁️</span></div>
            <button onClick={() => setStep(2)} style={{ width: '100%', padding: '15px', background: '#1a4edb', color: 'white', border: 'none', borderRadius: '10px', fontSize: '20px', cursor: 'pointer' }}>Register</button>
          </>
        ) : (
          <>
            <div style={box}><span style={label}>Service</span><input placeholder="Ex: Haircut, Doctor" style={input} /></div>
            <div style={box}><span style={label}>Date</span><input type="date" style={input} /></div>
            <button onClick={() => { alert('Account Ban Gaya!'); go('home') }} style={{ width: '100%', padding: '15px', background: '#1a4edb', color: 'white', border: 'none', borderRadius: '10px', fontSize: '20px', cursor: 'pointer' }}>Complete</button>
            <p onClick={() => setStep(1)} style={{ textAlign: 'center', color: '#1a4edb', cursor: 'pointer' }}>Back</p>
          </>
        )}
        <p style={{ textAlign: 'center' }}>Already have account? <span style={{ color: '#1a4edb', textDecoration: 'underline' }}>Login</span></p>
      </div>
    </div>
  )
}
export default CreateAccount