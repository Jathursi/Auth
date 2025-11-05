// src/components/Topbar.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Login from '../pages/Login';   // ← Add this import
import '../CSS/User/Topbar.css';

function Topbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);   // ← NEW: modal state

  const navigate = useNavigate();
  const location = useLocation();

  const smoothScroll = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavClick = (id, path) => {
    if (location.pathname !== '/') {
      navigate(path);
      setTimeout(() => smoothScroll(id), 100);
    } else {
      smoothScroll(id);
    }
  };

  useEffect(() => {
    if (!showLogin) return;
    const handleEsc = (e) => { if (e.key === 'Escape') setShowLogin(false); };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [showLogin]);

  return (
    <>
      <nav className="topbar">
        <div className="topbar-container">
          {/* Logo */}
          <Link to="/" className="topbar-logo" onClick={() => handleNavClick('home', '/')}>
            <span className="logo-icon">J</span>
            <span className="logo-text">J Boutique</span>
          </Link>

          {/* search bar */}
          <div className="topbar-search">
            <input type="text" placeholder="Search..." />
          </div>

          {/* CTA: Open Login Modal */}
          <div className="topbar-cta">
            <button className="btn-primary" onClick={() => setShowLogin(true)}>
              Login
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home', '/'); setMobileMenuOpen(false); }}>Home</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('about', '/'); setMobileMenuOpen(false); }}>About</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('services', '/'); setMobileMenuOpen(false); }}>Services</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('blog', '/'); setMobileMenuOpen(false); }}>Blog</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('contact', '/contact'); setMobileMenuOpen(false); }}>Contact</a></li>
            <li><Link to="/product" onClick={() => setMobileMenuOpen(false)}>Product</Link></li>
            <li>
              <button className="btn-primary mobile" onClick={() => { setShowLogin(true); setMobileMenuOpen(false); }}>
                Login
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* LOGIN MODAL POPUP */}
      {showLogin && <Login onClose={() => setShowLogin(false)} />}
    </>
  );
}

export default Topbar;