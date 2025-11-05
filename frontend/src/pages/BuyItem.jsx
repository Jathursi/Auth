import { useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const BuyItem = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user) {
      navigate(`/login?return=${encodeURIComponent(location.pathname)}`);
    }
  }, [user, navigate, location]);

  const handlePurchase = () => {
    alert(`Thank you, ${user.name}! Purchase successful.`);
    navigate('/dashboard');
  };

  if (!user) return null;

  return (
    <div style={{ maxWidth: 500, margin: '50px auto', padding: 20, border: '1px solid #ddd', borderRadius: 10 }}>
      <h2>Confirm Purchase</h2>
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <img src="https://via.placeholder.com/200" alt="Product" />
        <h3>Amazing Product</h3>
        <p><strong>Price: $99</strong></p>
      </div>
      <button
        onClick={handlePurchase}
        style={{
          width: '100%',
          padding: 15,
          background: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: 8,
          fontSize: 18
        }}
      >
        Confirm & Pay
      </button>
      <button
        onClick={() => navigate(-1)}
        style={{ marginTop: 10, width: '100%', padding: 10 }}
      >
        Back
      </button>
    </div>
  );
};

export default BuyItem;