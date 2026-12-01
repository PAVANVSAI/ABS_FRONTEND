import { useEffect, useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import {API_BASE_URL} from "../api.js"
function MyAppointments() {
    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const token = localStorage.getItem('token')
                if (!token) {
                    navigate('/login')
                    return
                }
                const response = await fetch(`${API_BASE_URL}/api/v1/appointments`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
                const data = await response.json()
                if (response.ok) {
                    setAppointments(data)
                } else if (response.status === 401 || response.status === 403) {
                    localStorage.removeItem('token')
                    navigate('/login')
                }
            } catch (error) {
                console.error('Network error:', error)
                alert('Unable to connect to the server.')
            } finally {
                setLoading(false)
            }
        }

        fetchAppointments()
    }, [navigate])

    const handleCancel = async (appointmentId) => {
        const token = localStorage.getItem('token')
        if (!appointmentId) return
        try {
            const isConfirmed = window.confirm('Are you sure you want to Cancel this Appointment?')
            if (!isConfirmed) return

           const cancellationReason = window.prompt("Enter cancellation reason:");

            if (!cancellationReason || !cancellationReason.trim()) {
                alert("Cancellation reason is required.");
                return;
            }

            const res = await fetch(
                `${API_BASE_URL}/api/v1/appointments/${appointmentId}/cancel`,{
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                cancellationReason: cancellationReason.trim()
            })
    }
)

            if (!res.ok) {
                throw new Error(`Failed to cancel appointment: ${res.status}`)
            }

            setAppointments((prevAppointments) =>
                prevAppointments.map((appointment) =>
                    appointment.id === appointment.appointmentId ? { ...appointment, status: 'CANCELLED' } : appointment
                )
            )
        } catch (error) {
            console.error("Error cancelling appointment:", error)
        }
    }

    if (loading) {
        return <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh'
        }}>
            <p>Loading appointments...</p>
        </div>
    }

    return (
        <section className="doctors-section">
            <h2>My Appointments</h2>

            {appointments.length === 0 ? (
                <div style={{ textAlign: 'center' }}>
                    <p style={{ marginBottom: '16px' }}>You have no appointments booked yet.</p>
                    <Link to="/doctors" className="btn-primary">
                        Book an Appointment
                    </Link>
                </div>
            ) : (
                <div className="doctors-grid">
                    {appointments.map((appointment) => (
                        <div className="doctors-card" key={appointment.appointmentId}>
                            <h3>Dr. {appointment.doctorName || appointment.doctor?.name || 'Specialist'}</h3>
                            <p><strong>Date:</strong> {appointment.appointmentDate}</p>
                            <p><strong>Time:</strong> {appointment.appointmentTime}</p>
                            <p><strong>Reason:</strong> {appointment.reason}</p>
                            <p><strong>Status:</strong> {appointment.status}</p>

                            {appointment.status !== 'CANCELLED' && appointment.status !== 'COMPLETED' && (
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={() => handleCancel(appointment.appointmentId)}
                                >
                                    Cancel Appointment
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </section>
    )
}

export default MyAppointments
