import { useState } from 'react'
import { API_BASE_URL } from '../api'
const FIELDS = [
  { name: 'name', label: 'Full Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'password', label: 'Password', type: 'password' },
  { name: 'phone', label: 'Phone', type: 'tel' },
  { name: 'dateOfBirth', label: 'Date of Birth', type: 'date' },
  { name: 'gender', label: 'Gender', type: 'select', options: ['MALE', 'FEMALE', 'OTHER'] },
  { name: 'emergencyContact', label: 'Emergency Contact', type: 'tel' },
  { name: 'bloodGroup', label: 'Blood Group', type: 'select', options: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
  { name: 'address', label: 'Address', type: 'textarea' }
]

function Register() {
  const [formData, setFormData] = useState({})

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async(e) => {
    e.preventDefault()
    const {
        name,
        email,
        password,
        phone,
        dateOfBirth,
        gender,
        address,
        emergencyContact,
        bloodGroup
    }=formData
    const payload ={
        email,
        password,
        patientDetails: {
            name: name,
            phone,
            dateOfBirth,
            gender,
            address,
            emergencyContact,
            bloodGroup
        }
    }
    try {
        const response=await fetch(`${API_BASE_URL}/public/auth/register`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })
        const data=await response.text()
        if(response.ok) {
            alert('Registration successful! ')
        } else {
            alert(data.message||'Registration failed.')
        }
    } catch (error) {
        console.error('Network error:',error)
        alert('Unable to connect to the server.Please try again later.')
    }
  }

  return (
    <section className="register-section">
      <form onSubmit={handleSubmit} className="register-card">
        <h2>Patient Registration</h2>

        {FIELDS.map((field) => (
          <div className="form-group" key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>

            {field.type === 'select' ? (
              <select
                id={field.name}
                name={field.name}
                onChange={handleChange}
                required
              >
                <option value="">Select {field.label}</option>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea
                id={field.name}
                name={field.name}
                rows="3"
                onChange={handleChange}
                required
              />
            ) : (
              <input
                id={field.name}
                type={field.type}
                name={field.name}
                onChange={handleChange}
                required
              />
            )}
          </div>
        ))}
        <button type="submit" className="register-btn">
          Create Account
        </button>
      </form>
    </section>
  )
}

export default Register