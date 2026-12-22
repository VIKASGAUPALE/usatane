// src/components/Login.jsx
//
// Premium, government-themed login page. Matches the site's existing
// Navy Blue (#001f3f) + Light Blue (#a8daf9) theme and Noto Sans
// Devanagari font. Fully responsive (mobile / tablet / desktop).
//
// Features:
//  - Centered card layout
//  - Username & password fields
//  - Show/Hide password toggle (eye icon, inline SVG — no extra icon
//    library needed)
//  - Login button with a loading spinner state
//  - Inline error message for invalid credentials
//  - Redirects to the page the user originally tried to visit (or "/")
//    after a successful login

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // If someone who is already logged in somehow lands on /login, bounce
  // them straight to where they were headed (or home).
  if (isAuthenticated) {
    const redirectTo = location.state?.from?.pathname || "/";
    navigate(redirectTo, { replace: true });
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(""); // clear error as soon as user starts correcting
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.username.trim() || !formData.password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    setIsLoading(true);

    // Small artificial delay so the loading state is visible and the login
    // feels intentional/secure rather than instantaneous. Purely cosmetic
    // since there is no real backend call happening.
    setTimeout(() => {
      const result = login(formData.username.trim(), formData.password);

      if (result.success) {
        const redirectTo = location.state?.from?.pathname || "/";
        navigate(redirectTo, { replace: true });
      } else {
        setError(result.message);
        setIsLoading(false);
      }
    }, 600);
  };

  return (
    <div className="login-page">
      {/* Decorative background layers */}
      <div className="login-bg-pattern" aria-hidden="true"></div>

      <div className="login-card">
        {/* Header / emblem area */}
        <div className="login-header">
          <div className="login-emblem">
            {/* Simple government-style emblem using SVG, avoids depending
                on any external logo file that may not exist in your project */}
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7v2h20V7L12 2z" fill="currentColor" />
              <rect x="4" y="10" width="2" height="9" fill="currentColor" />
              <rect x="9" y="10" width="2" height="9" fill="currentColor" />
              <rect x="14" y="10" width="2" height="9" fill="currentColor" />
              <rect x="19" y="10" width="2" height="9" fill="currentColor" />
              <rect x="2" y="20" width="20" height="2" fill="currentColor" />
            </svg>
          </div>
          <h1 className="login-title">Gram Panchayat Portal</h1>
          <p className="login-subtitle">ग्रामपंचायत अधिकृत संकेतस्थळ</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {/* Username field */}
          <div className="login-field">
            <label htmlFor="username">Username</label>
            <div className="login-input-wrapper">
              <svg className="login-input-icon" viewBox="0 0 24 24" width="18" height="18" fill="none">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.8" />
                <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                disabled={isLoading}
                autoFocus
              />
            </div>
          </div>

          {/* Password field */}
          <div className="login-field">
            <label htmlFor="password">Password</label>
            <div className="login-input-wrapper">
              <svg className="login-input-icon" viewBox="0 0 24 24" width="18" height="18" fill="none">
                <rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
              />
              {/* Show/Hide password toggle */}
              <button
                type="button"
                className="login-eye-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPassword ? (
                  // Eye-off icon
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <path d="M3 3l18 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <path
                      d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6 0 9.5 5.5 9.5 7 0 .7-.8 2.1-2.2 3.5M6.6 6.6C4 8.3 2.5 10.6 2.5 12c0 1.5 3.5 7 9.5 7 1.4 0 2.7-.3 3.8-.8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                    <path d="M9.9 10a3 3 0 0 0 4.1 4.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                ) : (
                  // Eye icon
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <path
                      d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="login-error" role="alert">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
                <path d="M12 8v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="12" cy="16" r="0.9" fill="currentColor" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Submit button with loading state */}
          <button type="submit" className="login-submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <span className="login-spinner" aria-hidden="true"></span>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <p className="login-footer-note">
          Authorized access only &middot; Gram Panchayat Office
        </p>
      </div>
    </div>
  );
}
