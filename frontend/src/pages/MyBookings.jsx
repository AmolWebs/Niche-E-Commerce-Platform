import { useState, useEffect } from 'react';
import axios from 'axios';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) return;

      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const { data } = await axios.get('/api/bookings/mybookings', config);
        setBookings(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>My Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {bookings.map((booking) => (
            <div key={booking._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', backgroundColor: '#fff' }}>
              <h3>{booking.service.name}</h3>
              <p><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</p>
              <p><strong>Status:</strong> {booking.status}</p>
              <p><strong>Address:</strong> {booking.address}</p>
              <p><strong>Price:</strong> ${booking.service.price}</p>
              {booking.status === 'Pending' && (
                <button 
                  onClick={async () => {
                    try {
                      const user = JSON.parse(localStorage.getItem('user'));
                      const config = { headers: { Authorization: `Bearer ${user.token}` } };
                      await axios.put(`/api/bookings/${booking._id}`, { status: 'Cancelled' }, config);
                      window.location.reload();
                    } catch (err) {
                      console.error(err);
                    }
                  }}
                  style={{ backgroundColor: 'red', marginTop: '10px' }}
                >
                  Cancel Booking
                </button>
              )}
              {booking.paymentStatus === 'Pending' && booking.status !== 'Cancelled' && (
                <button
                  onClick={async () => {
                    try {
                      const user = JSON.parse(localStorage.getItem('user'));
                      const config = { headers: { Authorization: `Bearer ${user.token}` } };
                      await axios.put(`/api/bookings/${booking._id}/pay`, {}, config);
                      alert('Payment Successful!');
                      window.location.reload();
                    } catch (err) {
                      console.error(err);
                      alert('Payment Failed');
                    }
                  }}
                  style={{ backgroundColor: '#4a90e2', marginTop: '10px', marginLeft: '10px' }}
                >
                  Pay Now
                </button>
              )}
              {booking.status === 'Completed' && (
                <button
                  onClick={async () => {
                    const rating = prompt('Enter rating (1-5):');
                    const comment = prompt('Enter comment:');
                    if (rating && comment) {
                      try {
                        const user = JSON.parse(localStorage.getItem('user'));
                        const config = { headers: { Authorization: `Bearer ${user.token}` } };
                        await axios.post('/api/reviews', {
                          service: booking.service._id,
                          rating,
                          comment
                        }, config);
                        alert('Review submitted!');
                      } catch (err) {
                        console.error(err);
                        alert('Failed to submit review');
                      }
                    }
                  }}
                  style={{ backgroundColor: '#4CAF50', marginTop: '10px' }}
                >
                  Rate Service
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
