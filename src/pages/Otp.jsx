import { useState } from 'react';

export default function Otp({ go }) {
  const [otp, setOtp] = useState(['7', '3', '9', '1']);
  const box = { background: 'white', borderRadius: '16px', padding: '30px 20px', maxWidth: '600px', margin: '20px auto', textAlign: 'center', boxShadow: '0 2px 10px #eee', fontFamily: 'Arial' };

  return (
    <div style={{ background: '#f8f9fa', minHeight: '100vh', padding: '15px' }}>
      <div style={box}>
        <p style={{ color: 'gray', margin: 0 }}>Page 5 of 5 • Confirm</p>
        <div style={{ height: '5px', background: '#e5e5e5', borderRadius: '10px', margin: '10px 0 20px', overflow: 'hidden' }}>
          <div style={{ width: '100%', height: '100%', background: '#22c55e' }}></div>
        </div>

        <h1 style={{ fontSize: '32px', margin: '10px 0' }}>OTP Verification</h1>
        <p style={{ color: '#333', fontSize: '16px' }}>We've sent a 4-digit code to your phone number +91 (987) •••-3210</p>
        <p style={{ color: '#16a34a', fontWeight: 'bold' }}>✓ OTP sent via SMS • just now</p>

        <p style={{ textAlign: 'left', fontSize: '18px', marginTop: '30px' }}>Enter the 4-digit code</p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          {otp.map((d, i) => (
            <input key={i} value={d}
              onChange={(e) => { const n = [...otp]; n[i] = e.target.value.slice(-1); setOtp(n); }}
              style={{ width: '60px', height: '60px', fontSize: '28px', textAlign: 'center', borderRadius: '10px', border: '1px solid #ddd', background: '#f8f9fa' }} />
          ))}
        </div>

        <p style={{ textAlign: 'left', color: 'gray' }}>Didn't get the code? <span style={{ color: '#2563eb', textDecoration: 'underline' }}>Resend code (28s)</span></p>

        <button onClick={() => go('success')} style={{ width: '100%', background: '#16a34a', color: 'white', border: 'none', padding: '16px', borderRadius: '10px', fontSize: '19px', fontWeight: 'bold', marginTop: '15px' }}>🔒 Verify OTP and Confirm</button>
        <p style={{ color: 'gray' }}>By verifying, you agree to our Terms & Privacy Policy</p>
      </div>
      <p onClick={() => go('booking')} style={{ maxWidth: '600px', margin: '10px auto', color: 'gray', cursor: 'pointer' }}>← Back to Payment Details</p>
    </div>
  );
}