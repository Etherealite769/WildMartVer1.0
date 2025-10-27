import React from 'react';
import './LandingPage.css';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-container">
      <div className="landing-left" />
      <div className="landing-right">
        <h1 className="landing-title">Welcome to WildMart</h1>
        <p className="landing-text">
          Discover a student-powered marketplace where you can showcase dorm finds, class essentials, and campus-made
          creations in a safe, university-only community.
        </p>
        <Link to="/login" className="landing-button">
          Explore Listings
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
