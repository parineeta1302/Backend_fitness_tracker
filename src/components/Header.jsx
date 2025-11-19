import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import './Header.css';
import logoImage from '/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if user is logged in and if they're an admin
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('username');
    setIsLoggedIn(!!token);
    setUsername(user || '');

    if (token) {
      try {
        const decoded = jwtDecode(token);
        const roles = decoded.authorities || decoded.roles || [];
        const hasAdminRole = roles.some(role => 
          role.authority === 'ROLE_ADMIN' || role === 'ROLE_ADMIN' || role === 'ADMIN'
        );
        setIsAdmin(hasAdminRole);
      } catch (error) {
        setIsAdmin(false);
      }
    } else {
      setIsAdmin(false);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setIsLoggedIn(false);
    setUsername('');
    setIsAdmin(false);
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <img src={logoImage} alt="Kaizen Logo" className="logo-image" />
          <span className="logo-text">KAIZEN</span>
          <span className="logo-subtitle">Fitness Tracker</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
                <i className="icon-dashboard"></i>
                Dashboard
              </Link>
              <Link to="/workout" className={location.pathname === '/workout' ? 'active' : ''}>
                <i className="icon-workout"></i>
                Workouts
              </Link>
              <Link to="/diet" className={location.pathname === '/diet' ? 'active' : ''}>
                <i className="icon-diet"></i>
                Nutrition
              </Link>
              {isAdmin && (
                <Link to="/admin" className={location.pathname === '/admin' ? 'active admin-link' : 'admin-link'}>
                  <i className="icon-admin"></i>
                  🔐 Admin
                </Link>
              )}
            </>
          ) : (
            <>
              <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>
                Login
              </Link>
              <Link to="/signup" className={location.pathname === '/signup' ? 'active' : ''}>
                Get Started
              </Link>
            </>
          )}
        </nav>

        {/* User Menu */}
        {isLoggedIn && (
          <div className="user-menu">
            <div className="user-avatar">
              <span className="user-initial">{username.charAt(0).toUpperCase()}</span>
            </div>
            <span className="username">Welcome, {username}</span>
            {isAdmin && <span className="admin-badge">ADMIN</span>}
            <button onClick={handleLogout} className="logout-btn">
              <i className="icon-logout"></i>
              Logout
            </button>
          </div>
        )}

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${isMenuOpen ? 'active' : ''}`}>
          {isLoggedIn ? (
            <>
              <div className="mobile-user-info">
                <div className="user-avatar">
                  <span className="user-initial">{username.charAt(0).toUpperCase()}</span>
                </div>
                <span className="username">Welcome, {username}</span>
                {isAdmin && <span className="admin-badge">ADMIN</span>}
              </div>
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                <i className="icon-dashboard"></i>
                Dashboard
              </Link>
              <Link to="/workout" onClick={() => setIsMenuOpen(false)}>
                <i className="icon-workout"></i>
                Workouts
              </Link>
              <Link to="/diet" onClick={() => setIsMenuOpen(false)}>
                <i className="icon-diet"></i>
                Nutrition
              </Link>
              {isAdmin && (
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="admin-link-mobile">
                  <i className="icon-admin"></i>
                  🔐 Admin Panel
                </Link>
              )}
              <button onClick={handleLogout} className="mobile-logout-btn">
                <i className="icon-logout"></i>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>
              <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                Get Started
              </Link>
            </>
          )}
        </nav>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && <div className="mobile-overlay" onClick={() => setIsMenuOpen(false)}></div>}
      </div>
    </header>
  );
};

export default Header;
