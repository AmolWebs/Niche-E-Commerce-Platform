import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await axios.get('/api/services');
        setServices(data);
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };

    fetchServices();
  }, []);

  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h1>Urban Company Clone</h1>
        <nav>
          <Link to="/login" style={{ marginRight: '15px', textDecoration: 'none', color: '#333' }}>Login</Link>
          <Link to="/register" style={{ textDecoration: 'none', color: '#333' }}>Register</Link>
        </nav>
      </header>

      <main style={{ padding: '20px' }}>
        <section className="hero" style={{ textAlign: 'center', margin: '50px 0' }}>
          <h2>Find the best professionals for your needs</h2>
          <p>Book trusted services for your home</p>
        </section>

        <section className="services" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          {services.map((service) => (
            <div key={service._id} className="service-card" style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#fff' }}>
              <img src={service.image} alt={service.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
              <div style={{ padding: '15px' }}>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <p style={{ fontWeight: 'bold' }}>${service.price}</p>
                <Link to="/book" state={{ service }} style={{ display: 'block', textAlign: 'center', marginTop: '10px', padding: '10px', backgroundColor: '#4a90e2', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>Book Now</Link>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Home;
