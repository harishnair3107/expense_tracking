import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Shield, Zap, ArrowRight, BarChart3, PieChart } from 'lucide-react';
import Button from '../components/Button';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="landing-container fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <span className="badge">The Future of Finance</span>
            <h1>Track Your Wealth <br /> <span className="gradient-text">Like a Pro</span></h1>
            <p className="hero-desc">
              Take control of your spending, save more, and live better. 
              The most advanced expense tracker built for the modern user.
            </p>
            <div className="hero-btns">
              <Link to="/register">
                <Button size="lg" className="primary-btn">
                  Get Started Free <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg">Live Demo</Button>
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-dashboard-preview">
          <div className="preview-card glass">
             {/* Mock Dashboard elements */}
             <div className="mock-chart"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section container">
        <div className="section-title">
          <h2>Why Choose Expenso?</h2>
          <p>Everything you need to master your money.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card glass">
            <TrendingUp className="feature-icon" />
            <h3>Income & Expenses</h3>
            <p>Effortlessly track every dollar coming in and out.</p>
          </div>
          <div className="feature-card glass">
            <BarChart3 className="feature-icon" />
            <h3>Monthly Insights</h3>
            <p>Get deep analysis of your spending habits over time.</p>
          </div>
          <div className="feature-card glass">
            <Zap className="feature-icon" />
            <h3>Smart Alerts</h3>
            <p>"You spent 30% more this month" - stay informed always.</p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="cta-section">
        <div className="container cta-box glass">
          <h2>Ready to transform your finances?</h2>
          <p>Join thousands of users tracking their way to financial freedom.</p>
          <Link to="/register">
            <Button size="lg">Create Your Account Now</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
