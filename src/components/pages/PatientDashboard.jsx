import  {useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_BASE_URL } from '../api'
function PatientDashboard() {
    const [profile,setProfile]=useState({})
    const [isEditing,setIsEditing]=useState(false)
    const [loading,setLoading]=useState(true)
    const navigate=useNavigate()
    useEffect(() => { 
        const token=localStorage.getItem('token')
        if(!token) {
            navigate('/login')
            return
        }
        const fetchProfile=async() => {
            try {
                const response=await fetch(`${API_BASE_URL}/api/v1/patients/me`, {
                    method: 'GET',
                    headers: {
                        'Authorization' : `Bearer ${token}`
                    }
                })
                const data=await response.json()
                if(response.ok) {
                    setProfile(data)
                } else if(response.status==401||response.status==403) {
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
        fetchProfile()
    },[navigate])
    const handleChange =(e) => {
        setProfile({ ...profile,[e.target.name]: e.target.value})
    }
    const handleUpdate=async(e) => {
        e.preventDefault()
        const token=localStorage.getItem('token')
        try {
            const response=await fetch(`${API_BASE_URL}/api/v1/patients/me` ,{
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(profile)
            })
            const updatedData =await response.json()
            if(response.ok) {
                setProfile(updatedData)
                alert('Profile updated successfully!')
                setIsEditing(false)
            } else {
                alert('Validation failure!Please Try Again Later')
            }
        } catch(error) {
            console.error('Update error:',error)
            alert('Unable to update.')
        }
    }
    if(loading) {
        return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100vh'
        }}>
            <p>Loading profile...</p>
        </div>
        )
    }
    if(isEditing) {
        return (
            <section className='register-section'>
                <form onSubmit={handleUpdate} className='register-card'>
                    <h2>Patient Profile</h2>
                    <div className='form-group'>
                        <label>Full Name: <input type='text' name='name' value={profile.name || ''} onChange={handleChange} /></label>
                        <label>Phone: <input type='tel' name='phone' value={profile.phone || ''} onChange={handleChange}/></label>
                        <label>DateOfBirth: <input type='date' name='dateOfBirth' value={profile.dateOfBirth || ''} onChange={handleChange} /></label>
                        <label>Gender: <select name='gender' value={profile.gender || ''} onChange={handleChange}>
                            <option value="">Select Gender</option>
                            <option value="MALE">Male</option>
                            <option value="FEMALE">Female</option>
                            <option value="OTHER">Other</option>
                            </select></label>
                        <label>Blood Group: <select name='bloodGroup' value={profile.bloodGroup || ''} onChange={handleChange}>
                            <option value="">Select Blood Group</option>
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                            </select></label>
                        <label>Emergency Contact: <input type='tel' name='emergencyContact' value={profile.emergencyContact || ''} onChange={handleChange}/></label>
                        <label>Address: <input type='text' name='address' value={profile.address || ''} onChange={handleChange}/></label>
                    </div>
                    <div>
                        <button type="submit" className='register-btn'>
                            Save Changes
                        </button>
                        <button type="button" onClick={() => setIsEditing(false)}>
                            Cancel
                        </button>
                    </div>
                </form>
            </section>
        )
    }
    return (
        <section className='register-section'>
            <div className='register-card'>
                <p><strong>Name: </strong>{profile.name}</p>
                <p><strong>Email: </strong>{profile.email}</p>
                <p><strong>Phone: </strong>{profile.phone}</p>
                <p><strong>DateOfBirth: </strong>{profile.dateOfBirth}</p>
                <p><strong>Gender: </strong>{profile.gender}</p>
                <p><strong>Blood Group: </strong>{profile.bloodGroup}</p>
                <p><strong>Emergency Contact:</strong>{profile.emergencyContact}</p>
                <p><strong>Address</strong>{profile.address}</p>
                <button type="button" className='register-btn' onClick={() => setIsEditing(true)}>Edit Profile</button>
            </div>
        </section>
    )
}
export default PatientDashboard