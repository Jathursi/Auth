import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Topbar from './Topbar';
const Home = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleBuyClick = () => {
    if (user) {
      navigate('/buy-item');
    } else {
      // Option 1: Redirect to login with return URL
      navigate('/login?return=/buy-item');
    }
  };

  return (
    <div>
      <Topbar />
      <h1>Welcome to Our Store</h1>
      <p>Amazing Product – Only $99!</p>
      <img src="https://via.placeholder.com/300" alt="Product" />
      <br /><br />
      <button
        onClick={handleBuyClick}
        style={{
          padding: '15px 30px',
          fontSize: '18px',
          background: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer'
        }}
      >
        Buy Now
      </button>

      {!user && (
        <p style={{ marginTop: '20px', color: '#666' }}>
          <Link to="/login">Login</Link> or <Link to="/signup">Sign up</Link> to purchase
        </p>
      )}
    </div>
  );
};

export default Home;