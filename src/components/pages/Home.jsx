import {Link} from 'react-router-dom'
function Home() {
    return (
        <>
            <section className='hero'>
                <div className='hero-content'>
                    <p className='hero-subtitle'>WELCOME TO HEALTHCARE</p>
                    <h1>Your Health, Our Priority</h1>
                    <p className="hero-description">
                        Find trusted specialists, check real-time availability, and book your 
                        medical appointments effortlessly in just a few clicks.
                    </p>
                    <div className='hero-buttons'>
                        <Link to="/my-appointments" className='btn-primary'>Book Appointment</Link>
                        <Link to="/doctors" className='btn-secondary'>Find Doctors</Link>
                        
                    </div>
                </div>
            </section>
        </>
    )
}
export default Home