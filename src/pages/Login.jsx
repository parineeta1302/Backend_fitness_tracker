import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';
import '../styles/auth.css';

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError('All fields are required.');
      return;
    }
    
    setError('');
    setSuccess('');
    setLoading(true);
    
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', form.username);
      setSuccess('Login successful! Redirecting to dashboard...');
      
      // Brief delay to show success message before redirecting
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    } catch (err) {
      console.error("Login error:", err);
      if (err.message === "Network Error" && !err.response) {
        setError('Unable to connect to the server. Please ensure the backend services are running.');
      } else {
        setError(err.response?.data?.message || 'Invalid username or password');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <h2>Welcome Back</h2>
      <p className="auth-subtitle">Sign in to continue your fitness journey</p>
      
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
      
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="input-group">
          <input 
            name="username" 
            placeholder="Enter your username" 
            value={form.username} 
            onChange={handleChange} 
            required 
            autoComplete="username"
          />
        </div>
        
        <div className="input-group">
          <input 
            name="password" 
            placeholder="Enter your password" 
            value={form.password} 
            onChange={handleChange} 
            required 
            type="password"
            autoComplete="current-password"
          />
        </div>
        
        <button type="submit" disabled={loading} className={loading ? 'loading' : ''}>
          {loading ? 'Signing in...' : success ? 'Redirecting...' : 'Sign In'}
        </button>
      </form>
      
      <div className="auth-link">
        Don't have an account? <Link to="/signup">Create one here</Link>
      </div>
      
      <div className="auth-link">
        <Link to="/">← Back to Home</Link>
      </div>
    </div>
  );
};

export default Login;
