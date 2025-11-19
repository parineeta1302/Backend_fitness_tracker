import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import '../styles/auth.css';

const Signup = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState('');
  const navigate = useNavigate();

  const validatePassword = (password) => {
    if (password.length < 6) return 'weak';
    if (password.length < 10) return 'medium';
    return 'strong';
  };

  const validate = () => {
    if (!form.username || !form.email || !form.password) return 'All fields are required.';
    if (form.username.length < 3) return 'Username must be at least 3 characters long.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return 'Invalid email address.';
    if (form.password.length < 6) return 'Password must be at least 6 characters long.';
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    if (name === 'password') {
      setPasswordStrength(validatePassword(value));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return setError(err);
    
    setError('');
    setLoading(true);
    
    try {
      await api.post('/auth/signup', form);
      setSuccess('Account created successfully! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      console.error("Signup error:", err);
      if (err.message === "Network Error" && !err.response) {
        setError('Unable to connect to the server. Please ensure the backend services are running.');
      } else {
        setError(err.response?.data?.message || 'Signup failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <p className="auth-subtitle">Join Kaizen and start your fitness journey</p>
      
      {success && <div className="success">{success}</div>}
      {error && <div className="error">{error}</div>}
      
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="input-group">
          <input 
            name="username" 
            placeholder="Choose a username" 
            value={form.username} 
            onChange={handleChange} 
            required 
            autoComplete="username"
          />
        </div>
        
        <div className="input-group">
          <input 
            name="email" 
            placeholder="Enter your email" 
            value={form.email} 
            onChange={handleChange} 
            required 
            type="email"
            autoComplete="email"
          />
        </div>
        
        <div className="input-group">
          <input 
            name="password" 
            placeholder="Create a strong password" 
            value={form.password} 
            onChange={handleChange} 
            required 
            type="password"
            autoComplete="new-password"
          />
          {form.password && (
            <div className="strength-indicator">
              <div className={`strength-bar strength-${passwordStrength}`}>
                <div className="strength-fill"></div>
              </div>
              <span>
                Password strength: {passwordStrength === 'weak' ? 'Weak' : passwordStrength === 'medium' ? 'Medium' : 'Strong'}
              </span>
            </div>
          )}
        </div>
        
        <button type="submit" disabled={loading} className={loading ? 'loading' : ''}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
      
      <div className="auth-link">
        Already have an account? <Link to="/login">Sign in here</Link>
      </div>
    </div>
  );
};

export default Signup;
