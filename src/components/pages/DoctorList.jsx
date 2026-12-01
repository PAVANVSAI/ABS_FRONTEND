import { API_BASE_URL } from "../api";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function DoctorList() {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    const [availableSlots, setAvailableSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState("");

    const [loading, setLoading] = useState(true);
    const [slotsLoading, setSlotsLoading] = useState(false);
    const [bookingLoading, setBookingLoading] = useState(false);

    const navigate = useNavigate();

    // Fetch doctors
    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await fetch(
                    `${API_BASE_URL}/api/v1/doctors`
                );

                const data = await response.json();

                if (response.ok) {
                    setDoctors(data);
                } else {
                    alert("Unable to fetch doctors.");
                }
            } catch (error) {
                console.error("Error fetching doctors:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDoctors();
    }, []);

    // Select doctor and fetch available slots
    const handleSelectDoctor = async (doctor) => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first to book an appointment.");
            navigate("/login");
            return;
        }

        setSelectedDoctor(doctor);
        setSelectedSlot("");
        setAvailableSlots([]);
        setSlotsLoading(true);

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/v1/doctoravailability`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok && Array.isArray(data)) {
                const filteredSlots = data.filter((slot) => {
                    return (
                        Number(slot.doctorId) === Number(doctor.doctorId) &&
                        slot.status === "AVAILABLE"
                    );
                });

                setAvailableSlots(filteredSlots);

                console.log("Available slots:", filteredSlots);
            } else {
                alert("Unable to fetch available slots.");
            }
        } catch (error) {
            console.error("Availability error:", error);
            alert("Unable to connect to the server.");
        } finally {
            setSlotsLoading(false);
        }
    };

    // Book appointment
    const handleBookSubmit = async (e) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!selectedSlot) {
            alert("Please select an available slot.");
            return;
        }

        const payload = {
            availabilityId: Number(selectedSlot)
        };

        setBookingLoading(true);

        try {
            const response = await fetch(
                `${API_BASE_URL}/api/v1/appointments`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(payload)
                }
            );

            if (response.ok) {
                alert("Appointment booked successfully!");

                setSelectedDoctor(null);
                setSelectedSlot("");
                setAvailableSlots([]);
            } else {
                const errorText = await response.text();
                let errorMessage = errorText;

                try {
                    const errorData = JSON.parse(errorText);
                    errorMessage =
                        errorData.message || errorData.error || errorText;
                } catch {
                    
                }

                alert(errorMessage || "Failed to book appointment.");
            }
        } catch (error) {
            console.error("Booking error:", error);
            alert("Unable to connect to the server.");
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) {
        return <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh'
        }}>
            <p>Loading Doctors...</p>;
        </div>
    }

    return (
        <section className="doctors-section">
            <h2>Our Specialists</h2>

            {selectedDoctor && (
                <form
                    onSubmit={handleBookSubmit}
                    className="register-card booking-form"
                >
                    <h3>
                        Book Appointment with {selectedDoctor.name}
                    </h3>

                    <p>
                        Specialization ID: {selectedDoctor.specializationId}
                    </p>

                    {slotsLoading ? (
                        <p style={{textAlign: 'center'}}>Loading available slots...</p>
                    ) : availableSlots.length > 0 ? (
                        <div className="form-group">
                            <label htmlFor="availabilitySlot">
                                Select Available Date and Time
                            </label>

                            <select
                                id="availabilitySlot"
                                value={selectedSlot}
                                onChange={(e) =>
                                    setSelectedSlot(e.target.value)
                                }
                                required
                            >
                                <option value="">
                                    -- Select a slot --
                                </option>

                                {availableSlots.map((slot) => (
                                    <option
                                        key={slot.availabilityId}
                                        value={slot.availabilityId}
                                    >
                                        {slot.date} | {slot.startTime} - {slot.endTime}
                                    </option>
                                ))}
                            </select>
                        </div>
                    ) : (
                        <p>No available slots for this doctor.</p>
                    )}

                    <button
                        type="submit"
                        className="register-btn"
                        disabled={
                            slotsLoading ||
                            bookingLoading ||
                            availableSlots.length === 0 ||
                            !selectedSlot
                        }
                    >
                        {bookingLoading
                            ? "Booking..."
                            : "Confirm Booking"}
                    </button>

                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                            setSelectedDoctor(null);
                            setSelectedSlot("");
                            setAvailableSlots([]);
                        }}
                    >
                        Cancel
                    </button>
                </form>
            )}

            <div className="doctors-grid">
                {doctors.map((doctor) => (
                    <div
                        className="doctors-card"
                        key={doctor.doctorId}
                    >
                        <h3>Dr. {doctor.name}</h3>

                        <p>
                            Qualification: {doctor.qualification}
                        </p>

                        <p>
                            Specialization ID: {doctor.specializationId}
                        </p>

                        <p>
                            Experience: {doctor.experience} years
                        </p>

                        <p>
                            Fee: ₹{doctor.consultationFee}
                        </p>

                        <button
                            type="button"
                            className="register-btn"
                            onClick={() => handleSelectDoctor(doctor)}
                        >
                            Book Appointment
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default DoctorList;
