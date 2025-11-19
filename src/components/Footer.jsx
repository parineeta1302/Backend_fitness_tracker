import React from 'react';
import './Footer.css';

const Footer = () => {
  const handleNewsletterSignup = (event) => {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Show success message
    const button = event.target.querySelector('button');
    const originalText = button.textContent;
    button.textContent = 'Subscribed!';
    button.classList.add('bg-green-500');
    
    // Reset after 2 seconds
    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove('bg-green-500');
      event.target.reset();
    }, 2000);
  };

  return (
    <footer className="footer-gradient text-white">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-grid">
          
          {/* Logo and Company Info */}
          <div className="footer-logo-section">
            <div className="footer-logo-container">
              {/* Logo */}
              <div className="footer-logo">
                <span className="footer-logo-text">KAIZEN</span>
              </div>
              <p className="footer-description">
                Transform your fitness journey with Kaizen - the ultimate fitness tracker designed for continuous improvement and lasting results.
              </p>
            </div>
            
            {/* Social Media Links */}
            <div className="footer-social">
              <a href="https://instagram.com/kaizenfitness" target="_blank" rel="noopener noreferrer" 
                 className="social-link instagram">
                <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                </svg>
              </a>
              <a href="https://facebook.com/kaizenfitness" target="_blank" rel="noopener noreferrer"
                 className="social-link facebook">
                <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="https://twitter.com/kaizenfitness" target="_blank" rel="noopener noreferrer"
                 className="social-link twitter">
                <svg className="social-icon" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#features" className="footer-link">Features</a></li>
              <li><a href="#pricing" className="footer-link">Pricing</a></li>
              <li><a href="#workouts" className="footer-link">Workouts</a></li>
              <li><a href="#nutrition" className="footer-link">Nutrition</a></li>
              <li><a href="#progress" className="footer-link">Progress Tracking</a></li>
              <li><a href="#community" className="footer-link">Community</a></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="footer-section">
            <h3 className="footer-heading">Customer Care</h3>
            <ul className="footer-links">
              <li>
                <a href="mailto:support@kaizenfitness.com" className="footer-link footer-contact">
                  <svg className="footer-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  Support Email
                </a>
              </li>
              <li>
                <a href="tel:+1-800-KAIZEN" className="footer-link footer-contact">
                  <svg className="footer-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  1-800-KAIZEN
                </a>
              </li>
              <li><a href="#help" className="footer-link">Help Center</a></li>
              <li><a href="#faq" className="footer-link">FAQ</a></li>
              <li><a href="#contact" className="footer-link">Contact Us</a></li>
              <li><a href="#live-chat" className="footer-link">Live Chat</a></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="footer-section">
            <h3 className="footer-heading">Company</h3>
            <ul className="footer-links">
              <li><a href="#about" className="footer-link">About Us</a></li>
              <li><a href="#careers" className="footer-link">Careers</a></li>
              <li><a href="#blog" className="footer-link">Blog</a></li>
              <li><a href="#press" className="footer-link">Press Kit</a></li>
              <li><a href="#privacy" className="footer-link">Privacy Policy</a></li>
              <li><a href="#terms" className="footer-link">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="footer-newsletter">
          <div className="newsletter-container">
            <h3 className="newsletter-heading">Stay Updated</h3>
            <p className="newsletter-description">Get the latest fitness tips, workout plans, and app updates delivered to your inbox.</p>
            <form className="newsletter-form" onSubmit={handleNewsletterSignup}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                required
                className="newsletter-input"
              />
              <button 
                type="submit"
                className="newsletter-button"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            © {new Date().getFullYear()} Kaizen Fitness Tracker. All rights reserved. | Empowering your fitness journey through continuous improvement.
          </div>
          <div className="footer-legal">
            <a href="#sitemap" className="footer-legal-link">Sitemap</a>
            <a href="#accessibility" className="footer-legal-link">Accessibility</a>
            <a href="#cookies" className="footer-legal-link">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
