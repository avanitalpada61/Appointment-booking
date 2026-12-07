import { useState } from 'react';

export default function Login({ go }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email) return alert('Email daalo');
    if (!password) return alert('Password daalo');
    alert('Login Successful!');
    go('home');
  };

  return (
    <div style={{ maxWidth: '92%', margin: '30px auto', padding: '0 8px' }}>
      <h1 style={{ textAlign: 'center' }}>Welcome Back 👋</h1>
      <p style={{ textAlign: 'center', color: '#555', fontSize: '20px' }}>Login to book your service</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 15, marginTop: 20 }}>
        <div style={{ background: 'white', padding: 15, borderRadius: 12 }}>
          <p>Email</p>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" style={{ width: '100%', padding: 12 }} />
        </div>

        <div style={{ background: 'white', padding: 15, borderRadius: 12 }}>
          <p>Password</p>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" style={{ width: '100%', padding: 12 }} />
        </div>

        <button onClick={handleLogin} style={{ width: '100%', padding: '15px', background: 'black', color: 'white', borderRadius: 10, fontSize: 16 }}>Login</button>
        <p style={{ textAlign: 'center' }}>Account nahi hai? <b style={{ color: 'blue', cursor: 'pointer' }} onClick={() => go('createAccount')}>Create Account</b></p>
      </div>
    </div>
  );
}