import { useState } from 'react';
import Home from "./pages/Home";
import Login from "./pages/Login";
import Services from "./pages/Services";
import ServicesDetails from "./pages/ServicesDetails";
import Booking from "./pages/Booking";
import Otp from "./pages/Otp";
import Appointments from "./pages/Appointments";
import Success from "./pages/Success";
import EditAppointment from "./pages/EditAppointment";
import CreateAccount from "./pages/CreateAccount";
import AdminServices from "./pages/AdminServices";
import './App.css';
import Support from "./pages/Support";
import Users from "./pages/Users";

export default function App() {
  const [page, setPage] = useState('Login');

  return (
    <div>
      {page === 'Login' && <Login go={setPage} />}
      {page === 'create' && <CreateAccount go={setPage} />}
      {page === 'home' && <Home go={setPage} />}
      {page === 'services' && <Services go={setPage} />}
      {page === 'details' && <ServicesDetails go={setPage} />}
      {page === 'booking' && <Booking go={setPage} />}
      {page === 'otp' && <Otp go={setPage} />}
      {page === 'appointments' && <Appointments go={setPage} />}
      {page === 'success' && <Success go={setPage} />}
      {page === 'edit' && <EditAppointment go={setPage} />}
      {page === 'admin-services' && <AdminServices go={setPage} />}
      {page === 'support' && <Support go={setPage} />}
      {page === 'users' && <Users go={setPage} />}
      {page === 'user' && <Users go={setPage} />}
    </div>
  );
}