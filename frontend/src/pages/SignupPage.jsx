import React from 'react';
import { Link } from 'react-router-dom';
import './SignupPage.css';

const SignupPage = () => {
  return (
    <div className="auth-container">
      <div className="auth-panel auth-panel--info">
        <div className="auth-illustration" aria-hidden />
        <p className="auth-description">
          Join WildMart to share your preloved books, gadgets, and student services with peers who actually need them.
        </p>
        <Link to="/login" className="auth-button">
          Back to Login
        </Link>
      </div>
      <div className="auth-panel auth-panel--form">
        <div className="auth-dots" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <form className="auth-form">
          <label className="auth-label" htmlFor="signup-username">
            Username
          </label>
          <input id="signup-username" className="auth-input" type="text" placeholder="Enter username" />

          <label className="auth-label" htmlFor="signup-password">
            Password
          </label>
          <input id="signup-password" className="auth-input" type="password" placeholder="Enter password" />

          <label className="auth-label" htmlFor="signup-email">
            Email Address
          </label>
          <input id="signup-email" className="auth-input" type="email" placeholder="Enter email" />

          <button type="submit" className="auth-button">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
