import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h1>Welcome, {user?.name}!</h1>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>
      <button onClick={logout} style={{ padding: 10, background: '#dc3545', color: 'white' }}>
        Logout
      </button>
      {user?.role === 'admin' && (
        <button onClick={() => navigate('/admin')} style={{ marginLeft: 10, padding: 10 }}>
          Go to Admin Panel
        </button>
      )}
    </div>
  );
};

export default Dashboard;