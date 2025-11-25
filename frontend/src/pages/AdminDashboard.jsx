import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || user.role !== 'admin') return;

      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      try {
        // Assuming we have these endpoints (will create them next)
        const usersRes = await axios.get('/api/admin/users', config);
        const bookingsRes = await axios.get('/api/admin/bookings', config);
        setUsers(usersRes.data);
        setBookings(bookingsRes.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Admin Dashboard</h2>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 1 }}>
          <h3>Users</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {users.map(u => (
              <li key={u._id} style={{ borderBottom: '1px solid #ddd', padding: '10px' }}>
                {u.name} ({u.email}) - {u.role}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ flex: 1 }}>
          <h3>All Bookings</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {bookings.map(b => (
              <li key={b._id} style={{ borderBottom: '1px solid #ddd', padding: '10px' }}>
                {b.service.name} by {b.user.name} - {b.status}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
