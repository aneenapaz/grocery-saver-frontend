import React from 'react';
import './LandingPage.css';

// CORRECTED: Import each icon from its specific package.
import { GiCook } from 'react-icons/gi';
import { AiOutlineSchedule } from 'react-icons/ai';
import { IoMdNotificationsOutline } from 'react-icons/io';

import heroImage from '../assets/image1.jpg';

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Navbar Section */}
      <nav className="navbar">
        <div className="navbar-logo">SaverCart</div>
        {/* The right side of the navbar is now empty as requested */}
        <div className="navbar-links">
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Save food. Save money. Plan smarter with SaverCart.</h1>
          <p>
            SaverCart generates weekly meal plans from your pantry, prioritizing items by expiry and respecting your dietary needs.
            Cut waste, cut costs, and simplify daily meals.
          </p>
          <div className="hero-buttons">
            {/* The primary and secondary buttons are now styled to match the navbar buttons. */}
            {/* The Preview Demo button has been removed as requested */}
            <button className="btn nav-btn">Login</button>
            <button className="btn nav-btn">Sign Up</button>
          </div>
        </div>
        <div className="hero-image-container">
          <img src={heroImage} alt="A basket of fresh ingredients" className="kitchen-image" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Our Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <GiCook className="feature-icon" />
            <h3>Personalized Meal Planning</h3>
            <p>Considers your dietary restrictions, allergies, and preferences.</p>
          </div>
          <div className="feature-card">
            <AiOutlineSchedule className="feature-icon" />
            <h3>Automated Meal Planning</h3>
            <p>Generates a weekly meal plan from your inventory, prioritizing items by expiry.</p>
          </div>
          <div className="feature-card">
            <IoMdNotificationsOutline className="feature-icon" />
            <h3>Expiry Date Alerts</h3>
            <p>Timely notifications the day an item is set to expire—preventing food from being forgotten and wasted.</p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2>What people say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p>"Cut my weekly waste in half. Planning is effortless now."</p>
            <p className="testimonial-author">— Jamie L.</p>
          </div>
          <div className="testimonial-card">
            <p>"I love that it respects my allergies and uses what I already have."</p>
            <p className="testimonial-author">— Priya S.</p>
          </div>
          <div className="testimonial-card">
            <p>"Expiry alerts saved so much food. It's like a smart pantry."</p>
            <p className="testimonial-author">— Marco T.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
