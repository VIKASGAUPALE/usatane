// src/components/Navbar.jsx
//
// ⚠️ INTEGRATION NOTE:
// I did not receive your actual Navbar.jsx source (your uploaded zip only
// contained the compiled /build output), so this is a TEMPLATE showing
// exactly what to add. Do NOT overwrite your real Navbar with this file —
// instead copy the 3 marked sections into your existing Navbar.jsx:
//
//   1. The import for useAuth + useNavigate (top of file)
//   2. The `handleLogout` function (inside your component, above `return`)
//   3. The <button className="logout-btn">...</button> JSX
//      (placed in the top-right of your existing nav markup)
//
// Everything else below (nav links, logo, etc.) is placeholder — replace
// with your real navbar content.

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // 1. ADD THIS IMPORT
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const { logout, username } = useAuth(); // 1. ADD THIS HOOK CALL

  // 2. ADD THIS FUNCTION
  const handleLogout = () => {
    logout(); // clears localStorage + auth state
    navigate("/login", { replace: true }); // redirect to login page
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Gram Panchayat</Link>
      </div>

      {/* --- REPLACE THIS BLOCK with your existing nav links --- */}
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/gallery">Gallery</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
      {/* --- END REPLACE --- */}

      {/* 3. ADD THIS BLOCK — place it top-right of your navbar */}
      <div className="navbar-auth">
        {username && <span className="navbar-username">Hi, {username}</span>}
        <button className="logout-btn" onClick={handleLogout}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 17l5-5-5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 12H9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Logout
        </button>
      </div>
    </nav>
  );
}
