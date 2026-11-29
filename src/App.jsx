import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/pages/Home.jsx'
import Register from './components/pages/Register.jsx'
import Login from './components/pages/Login.jsx'
import PatientDashboard from './components/pages/PatientDashboard.jsx'
import DoctorList from './components/pages/DoctorList.jsx'
import MyAppointments from './components/pages/MyAppointments.jsx'
import Navbar from './components/pages/Navbar.jsx'
function App() {
    return(
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register/>} />
                <Route path="/login" element={<Login/>}  />
                <Route path="/patient/dashboard" element={< PatientDashboard />} />
                <Route path='/doctors' element={< DoctorList />} />
                <Route path='/my-appointments' element={<MyAppointments />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
