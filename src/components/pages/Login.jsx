import { useState,useEffect } from "react";
import { Link,useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../api";
import PatientDashboard from "./PatientDashboard";
const FIELDS =[
    {name: 'email',label: 'Email',type:'email'},
    {name: 'password',label: 'Password',type: 'password'}
]
function Login() {
    const [formData,setFormData]=useState({})
    const navigate=useNavigate()
    const handleChange=(e)=> {
        setFormData({ ...formData,[e.target.name]: e.target.value })
    }
    const handleSubmit=async(e) => {
        e.preventDefault()
        try {
            const response=await fetch(`${API_BASE_URL}/public/auth/login` , {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            const data=await response.json()
            console.log('Login response:',data)
            if(response.ok) {
                localStorage.setItem('token',data.accessToken)
                alert('Login Successful')
                navigate('/patient/dashboard')
            } else {
                alert(data.message || 'Login Failed')
            }
        } catch (error) {
            console.error('Network error:', error)
            alert('Unable to connect to the server.')
        }
    }
    return (
        <section className="register-section">
            <form onSubmit={handleSubmit} className="register-card">
                <h2>Patient Login</h2>
                {FIELDS.map((field) => (
                    <div className="form-group" key={field.name}>
                        <label htmlFor={field.name}>{field.label}</label>
                        <input 
                            id={field.name}
                            type={field.type}
                            name={field.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                ))}
                <button type="submit" className="login-btn">Login</button>
                <p>Dont't have an Account? <Link to="/register">Register</Link></p>
            </form>
        </section>
    )
}
export default Login