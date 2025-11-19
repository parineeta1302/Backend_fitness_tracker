import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Transform Your Fitness Journey with 
              <span className="highlight"> Kaizen</span>
            </h1>
            <p className="hero-subtitle">
              Embrace continuous improvement with our comprehensive fitness tracker. 
              Monitor workouts, nutrition, and progress all in one place.
            </p>
            <div className="hero-buttons">
              <Link to="/signup" className="btn-primary">
                Start Your Journey
              </Link>
              <Link to="/login" className="btn-secondary">
                Already Member? Login
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">10K+</span>
                <span className="stat-label">Active Users</span>
              </div>
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Workouts Tracked</span>
              </div>
              <div className="stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-card">
              <div className="card-header">
                <h3>Today's Progress</h3>
                <span className="status-green">●</span>
              </div>
              <div className="progress-item">
                <span>Workouts</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '75%'}}></div>
                </div>
                <span>3/4</span>
              </div>
              <div className="progress-item">
                <span>Calories</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '60%'}}></div>
                </div>
                <span>1200/2000</span>
              </div>
              <div className="progress-item">
                <span>Water</span>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '80%'}}></div>
                </div>
                <span>6/8 glasses</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Kaizen?</h2>
          <p className="section-subtitle">Everything you need for your fitness journey</p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon workout-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29l-1.43-1.43z"/>
                </svg>
              </div>
              <h3>Smart Workout Tracking</h3>
              <p>Log exercises, track sets, reps, and weights with our intuitive interface. Monitor your strength gains over time.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon nutrition-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z"/>
                </svg>
              </div>
              <h3>Nutrition Management</h3>
              <p>Track calories, macros, and meals. Get insights into your eating habits and optimize your nutrition plan.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon progress-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
                </svg>
              </div>
              <h3>Progress Analytics</h3>
              <p>Visualize your fitness journey with detailed charts and analytics. See trends and celebrate milestones.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon goal-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3>Goal Setting</h3>
              <p>Set personalized fitness goals and track your progress. Stay motivated with achievement badges.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Our Users Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Kaizen has completely transformed how I approach fitness. The tracking features are incredible!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">S</div>
                <div className="author-info">
                  <span className="author-name">Sarah Johnson</span>
                  <span className="author-role">Fitness Enthusiast</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"The nutrition tracking helped me understand my eating habits and achieve my weight loss goals."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">M</div>
                <div className="author-info">
                  <span className="author-name">Mike Chen</span>
                  <span className="author-role">Weight Loss Success</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Simple, intuitive, and powerful. Everything I need to stay consistent with my workouts."</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">A</div>
                <div className="author-info">
                  <span className="author-name">Alex Rodriguez</span>
                  <span className="author-role">Personal Trainer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Kaizen Journey?</h2>
            <p>Join thousands of users who have transformed their fitness with continuous improvement</p>
            <Link to="/signup" className="btn-primary large">
              Get Started Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;