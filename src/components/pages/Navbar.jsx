import { Link, useNavigate, useLocation } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  useLocation()

  const token = localStorage.getItem('token')

  const handleLogout = () => {
    localStorage.removeItem('token')
    alert('Logged out successfully.')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <img src="/ABS Healthcare Booking Logo.png" alt="ABS Logo" Name="navbar-logo" />
      <div className="logo">
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
          <h2>HealthCare Clinic</h2>
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/doctors">Doctors</Link>

        {token ? (
          <>
            <Link to="/my-appointments">My Appointments</Link>
            <Link to="/patient/dashboard">Profile</Link>
            <button type="button" onClick={handleLogout} className="book-btn" style={{ border: 'none', cursor: 'pointer' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="book-btn">Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}
export default Navbar