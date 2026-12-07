import { useState } from 'react';

export default function Booking({ go }) {
  const [step, setStep] = useState(1); // 1 = Details, 2 = Appointment
  const [name, setName] = useState('khushi');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('Home Visit');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const handleNext = () => {
  if (!phone) return alert('Phone Number daalo');
  if (phone.length !== 10) return alert('Phone Number 10 digit ka hona chahiye');
  if (!address) return alert('Address daalo');
  setStep(2);
};

  const handleSendOtp = () => {
    if (!date) return alert('Date select karo');
    if (!time) return alert('Time select karo');
    alert('Your OTP is 1234');
    go('otp');
  };

  // STEP 2 - Appointment wala alag page
  if (step === 2) {
    return (
      <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
        <h2 style={{ textAlign: 'center' }}>Appointment</h2>
        <p style={{ textAlign: 'center' }}>Doctor Consultation - $500</p>

        <div style={{ background: 'white', padding: 15, borderRadius: 12 }}>
          <p>Select Date *</p>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ width: '100%', padding: 12, marginBottom: 15 }} />
          <p>Select Time *</p>
          <input type="time" value={time} onChange={e => setTime(e.target.value)} style={{ width: '100%', padding: 12, marginBottom: 15 }} />
          <p>Additional Notes (Optional)</p>
          <input value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any specific requirements..." style={{ width: '100%', padding: 12 }} />
        </div>

        <button onClick={handleSendOtp} style={{ width: '100%', padding: 15, marginTop: 20, background: 'black', color: 'white', borderRadius: 10, fontSize: 16 }}>Send OTP</button>
        <p style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => setStep(1)}>Back</p>
      </div>
    );
  }

  // STEP 1 - Booking wala page
  return (
    <div style={{ maxWidth: 450, margin: '0 auto', padding: 20 }}>
      <h2 style={{ textAlign: 'center' }}>Book Appointment</h2>

      <div style={{ background: 'white', padding: 15, borderRadius: 12, marginBottom: 15 }}>
        <h3>Your Details</h3>
        <p>Full Name *</p>
        <input value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', padding: 10, marginBottom: 10 }} />
        <p>Phone Number *</p>
        <input type="tel" inputMode="numeric" maxLength={10}value={phone}onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}placeholder="10-digit mobile number"/>
      </div>

      <div style={{ background: 'white', padding: 15, borderRadius: 12, marginBottom: 15 }}>
        <h3>Service Summary</h3>
        <p><b>Doctor Consultation</b></p>
        <p>General health checkup - $500</p>
      </div>

      <div style={{ background: 'white', padding: 15, borderRadius: 12, marginBottom: 15 }}>
        <h3>Service Location</h3>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => setLocation('Home Visit')} style={{ flex: 1, padding: 10, background: location === 'Home Visit' ? 'black' : 'white', color: location === 'Home Visit' ? 'white' : 'black', borderRadius: 8 }}>Home Visit</button>
          <button onClick={() => setLocation('At Clinic')} style={{ flex: 1, padding: 10, background: location === 'At Clinic' ? 'black' : 'white', color: location === 'At Clinic' ? 'white' : 'black', borderRadius: 8 }}>At Clinic</button>
        </div>
        <p style={{ marginTop: 10 }}>Full Address</p>
        <input value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter your full address" style={{ width: '100%', padding: 10 }} />
      </div>

      <button onClick={handleNext} style={{ width: '100%', padding: 15, background: 'black', color: 'white', borderRadius: 10, fontSize: 16 }}>Next - Select Appointment</button>
      <p style={{ textAlign: 'center', cursor: 'pointer' }} onClick={() => go('services')}>Back to Services</p>
    </div>
  );
}