import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={{ padding: 20 }}>
      <h1>Admin Panel</h1>
      <p>Hello Admin {user?.name}</p>
      <button onClick={logout} style={{ padding: 10, background: '#dc3545', color: 'white' }}>
        Logout
      </button>
    </div>
  );
};

export default AdminDashboard;