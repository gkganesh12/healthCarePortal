import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="container">
            <h1>Your Health, Our Priority</h1>
            <p>
              Discover comprehensive health resources, connect with healthcare professionals, 
              and take control of your wellness journey with our innovative platform.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/register" className="btn btn-primary btn-lg">
                <i className="fas fa-rocket"></i>
                Get Started Today
              </Link>
              <Link to="/resources" className="btn btn-secondary btn-lg">
                <i className="fas fa-book-open"></i>
                Explore Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2>Why Choose HealthCare+?</h2>
            <p style={{ fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
              We provide cutting-edge healthcare solutions designed to empower you 
              with the knowledge and tools needed for optimal health management.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-book-medical"></i>
              </div>
              <h3>Comprehensive Resources</h3>
              <p>
                Access a vast library of health information, medical guides, and wellness tips 
                curated by healthcare professionals.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-user-md"></i>
              </div>
              <h3>Expert Support</h3>
              <p>
                Connect with certified healthcare professionals and get personalized 
                advice for your health concerns.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Secure & Private</h3>
              <p>
                Your health data is protected with enterprise-grade security and 
                complete privacy compliance.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>Mobile Friendly</h3>
              <p>
                Access your health information anywhere, anytime with our responsive 
                design and mobile-optimized interface.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Health Tracking</h3>
              <p>
                Monitor your health progress with advanced analytics and personalized 
                insights to achieve your wellness goals.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>24/7 Support</h3>
              <p>
                Get help whenever you need it with our round-the-clock customer support 
                and emergency assistance services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>10K+</h3>
              <p>Active Users</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Health Resources</p>
            </div>
            <div className="stat-item">
              <h3>50+</h3>
              <p>Expert Doctors</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '5rem 0', background: 'var(--white)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2>Ready to Transform Your Health?</h2>
            <p style={{ fontSize: '1.125rem', marginBottom: '2rem' }}>
              Join thousands of users who have already taken control of their health journey. 
              Start your transformation today.
            </p>
            <Link to="/register" className="btn btn-success btn-lg">
              <i className="fas fa-heart"></i>
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
