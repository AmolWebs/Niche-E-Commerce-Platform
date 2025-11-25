import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const service = location.state?.service;

  const [formData, setFormData] = useState({
    date: '',
    address: '',
    notes: '',
  });

  const { date, address, notes } = formData;

  useEffect(() => {
    if (!service) {
      navigate('/');
    }
  }, [service, navigate]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user) {
      alert('Please login to book a service');
      navigate('/login');
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.post('/api/bookings', {
        service: service._id,
        date,
        address,
        notes,
      }, config);

      alert('Booking Successful!');
      navigate('/my-bookings');
    } catch (err) {
      console.error(err);
      alert('Booking Failed');
    }
  };

  if (!service) return null;

  return (
    <div className="form-container">
      <h2>Book {service.name}</h2>
      <p>Price: ${service.price}</p>
      <form onSubmit={onSubmit}>
        <label>Date</label>
        <input
          type="date"
          name="date"
          value={date}
          onChange={onChange}
          required
        />
        <label>Address</label>
        <input
          type="text"
          name="address"
          value={address}
          onChange={onChange}
          placeholder="Your Address"
          required
        />
        <label>Notes</label>
        <input
          type="text"
          name="notes"
          value={notes}
          onChange={onChange}
          placeholder="Special instructions"
        />
        <button type="submit">Confirm Booking</button>
      </form>
    </div>
  );
};

export default Booking;
