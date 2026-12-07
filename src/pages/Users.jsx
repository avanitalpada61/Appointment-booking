export default function Users({ go, user }) {
  const currentUser = user || { name: 'Guest User', email: 'Not logged in', phone: '-' };

  return (
    <div style={{ maxWidth: 500, margin: '20px auto', padding: 20, textAlign: 'center' }}>
      <h1>My Profile</h1>
      <div style={{ background: 'white', padding: 20, borderRadius: 12, marginTop: 20 }}>
        <p>Name: {currentUser.name}</p>
        <p>Email: {currentUser.email}</p>
        <p>Phone: {currentUser.phone}</p>
      </div>
      <button onClick={() => go('login')} style={{ marginTop: 20, padding: 12, width: '100%', background: 'red', color: 'white', border: 'none', borderRadius: 8 }}>
        Logout
      </button>
    </div>
  );
}