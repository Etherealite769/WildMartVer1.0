import React from 'react';
import { Link } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  return (
    <div className="auth-container">
      <div className="auth-panel auth-panel--form">
        <div className="auth-dots" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <form className="auth-form">
          <label className="auth-label" htmlFor="login-username">
            Username
          </label>
          <input id="login-username" className="auth-input" type="text" placeholder="Enter username" />

          <label className="auth-label" htmlFor="login-password">
            Password
          </label>
          <input id="login-password" className="auth-input" type="password" placeholder="Enter password" />

          <button type="button" className="auth-link auth-link--inline">
            Forgot password?
          </button>

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>
      </div>
      <div className="auth-panel auth-panel--info">
        <div className="auth-illustration" aria-hidden />
        <p className="auth-description">
          Sign in to reconnect with classmates, manage listings, and keep your campus marketplace moving.
        </p>
        <Link to="/signup" className="auth-button auth-button--secondary">
          Create an Account
        </Link>
      </div>
    </div>
  );
};

export default LoginPage;
