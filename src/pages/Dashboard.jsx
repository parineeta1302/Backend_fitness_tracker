import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { Link } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import './Dashboard.css';

const Dashboard = () => {
  const [summary, setSummary] = useState({ caloriesBurned: 0, caloriesIntake: 0, username: '' });
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update time every minute
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        // Get user info from JWT token
        const token = localStorage.getItem('token');
        if (!token) {
          setLoading(false);
          return;
        }
        
        const decodedToken = jwtDecode(token);
        const userId = decodedToken.id;
        const username = decodedToken.sub;
        
        console.log('Dashboard - User ID:', userId, 'Username:', username);
        
        // Fetch user summary from auth service
        const userRes = await api.get('http://localhost:8081/auth/user/summary');
        
        // Fetch total calories burned from workout service
        const workoutRes = await api.get(`http://localhost:8082/workouts/user/${userId}/total-calories`);
        
        // Fetch total calories intake from diet service
        const dietRes = await api.get(`http://localhost:8083/diets/user/${userId}/total-calories`);
        
        setSummary({
          username: userRes.data.username,
          caloriesBurned: workoutRes.data.totalCalories,
          caloriesIntake: dietRes.data.totalCalories
        });
        
        console.log('Dashboard - Summary loaded:', {
          username: userRes.data.username,
          caloriesBurned: workoutRes.data.totalCalories,
          caloriesIntake: dietRes.data.totalCalories
        });
        
      } catch (err) {
        console.error('Error fetching dashboard summary:', err);
        // Fallback - get username from token if available
        try {
          const token = localStorage.getItem('token');
          if (token) {
            const decodedToken = jwtDecode(token);
            setSummary(prev => ({
              ...prev,
              username: decodedToken.sub || ''
            }));
          }
        } catch (tokenErr) {
          console.error('Error decoding token:', tokenErr);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getMotivationalQuote = () => {
    const quotes = [
      "Small progress is still progress! 💪",
      "Your only competition is who you were yesterday! 🌟",
      "Strong bodies lead to strong minds! 🧠",
      "Every workout is a step closer to your goals! 🎯",
      "Consistency is the key to success! 🔑"
    ];
    return quotes[Math.floor(Math.random() * quotes.length)];
  };

  const calculateNetCalories = () => {
    return summary.caloriesIntake - summary.caloriesBurned;
  };

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your fitness journey...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Hero Section */}
      <div className="dashboard-hero">
        <div className="welcome-section">
          <h1 className="welcome-title">
            {getGreeting()}, <span className="username-highlight">{summary.username}!</span>
          </h1>
          <p className="welcome-subtitle">{getMotivationalQuote()}</p>
          <div className="current-date">
            {currentTime.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>
        
        <div className="fitness-illustration">
          <div className="fitness-card animate-float">
            <div className="card-header">
              <h3>Today's Progress</h3>
              <span className="status-indicator"></span>
            </div>
            <div className="progress-ring">
              <svg className="progress-ring-svg" width="120" height="120">
                <circle
                  className="progress-ring-circle-bg"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                  fill="transparent"
                  r="52"
                  cx="60"
                  cy="60"
                />
                <circle
                  className="progress-ring-circle"
                  stroke="#1db954"
                  strokeWidth="8"
                  fill="transparent"
                  r="52"
                  cx="60"
                  cy="60"
                  style={{
                    strokeDasharray: `${2 * Math.PI * 52}`,
                    strokeDashoffset: `${2 * Math.PI * 52 * (1 - getProgressPercentage(summary.caloriesBurned, 2000) / 100)}`
                  }}
                />
              </svg>
              <div className="progress-text">
                <span className="progress-number">{Math.round(getProgressPercentage(summary.caloriesBurned, 2000))}%</span>
                <span className="progress-label">Daily Goal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card calories-burned">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29l-1.43-1.43z"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Calories Burned</h3>
            <p className="stat-number">{summary.caloriesBurned}</p>
            <div className="stat-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill calories-burned-fill" 
                  style={{width: `${getProgressPercentage(summary.caloriesBurned, 2000)}%`}}
                ></div>
              </div>
              <span className="progress-text">Goal: 2000 cal</span>
            </div>
          </div>
        </div>

        <div className="stat-card calories-intake">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Calories Intake</h3>
            <p className="stat-number">{summary.caloriesIntake}</p>
            <div className="stat-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill calories-intake-fill" 
                  style={{width: `${getProgressPercentage(summary.caloriesIntake, 2500)}%`}}
                ></div>
              </div>
              <span className="progress-text">Target: 2500 cal</span>
            </div>
          </div>
        </div>

        <div className="stat-card net-calories">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Net Calories</h3>
            <p className={`stat-number ${calculateNetCalories() < 0 ? 'negative' : 'positive'}`}>
              {calculateNetCalories() > 0 ? '+' : ''}{calculateNetCalories()}
            </p>
            <span className="stat-description">
              {calculateNetCalories() > 500 ? 'Surplus - Consider more activity' : 
               calculateNetCalories() > 0 ? 'Balanced - Great job!' : 
               'Deficit - Fuel your body!'}
            </span>
          </div>
        </div>

        <div className="stat-card streak">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <div className="stat-content">
            <h3>Current Streak</h3>
            <p className="stat-number">7</p>
            <span className="stat-description">Days active this week</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3 className="section-title">Quick Actions</h3>
        <div className="action-cards">
          <Link to="/workout" className="action-card workout-action">
            <div className="action-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29l-1.43-1.43z"/>
              </svg>
            </div>
            <div className="action-content">
              <h4>Start Workout</h4>
              <p>Track your exercises and build strength</p>
            </div>
            <div className="action-arrow">→</div>
          </Link>

          <Link to="/diet" className="action-card diet-action">
            <div className="action-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/>
              </svg>
            </div>
            <div className="action-content">
              <h4>Log Nutrition</h4>
              <p>Track your meals and stay on target</p>
            </div>
            <div className="action-arrow">→</div>
          </Link>
        </div>
      </div>

      {/* Achievement Section */}
      <div className="achievements">
        <h3 className="section-title">Recent Achievements</h3>
        <div className="achievement-cards">
          <div className="achievement-card">
            <div className="achievement-badge">🏆</div>
            <div className="achievement-content">
              <h4>7-Day Streak</h4>
              <p>Logged activities for a full week!</p>
            </div>
          </div>
          <div className="achievement-card">
            <div className="achievement-badge">🔥</div>
            <div className="achievement-content">
              <h4>Calorie Goal Met</h4>
              <p>Hit your target 5 days this week</p>
            </div>
          </div>
          <div className="achievement-card">
            <div className="achievement-badge">💪</div>
            <div className="achievement-content">
              <h4>First Workout</h4>
              <p>Started your fitness journey</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
