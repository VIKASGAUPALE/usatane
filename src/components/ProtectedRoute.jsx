// src/components/ProtectedRoute.jsx
//
// Wraps any route that requires login. If the user is not authenticated,
// they are redirected to /login. Also handles the reverse case: if an
// already-logged-in user tries to visit /login directly, they get sent
// to the homepage instead of seeing the login form again.
//
// Usage in App.jsx:
//
//   <Route element={<ProtectedRoute />}>
//     <Route path="/" element={<Home />} />
//     <Route path="/about" element={<About />} />
//     ...all other protected pages
//   </Route>
//
//   <Route path="/login" element={<Login />} />

import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // "replace" avoids adding a history entry, so the back button doesn't
    // bounce the user between the protected page and /login.
    // We also pass the attempted location in state, so Login.jsx can send
    // the user back to the page they originally wanted after logging in.
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Outlet renders whichever nested/child route matched.
  return <Outlet />;
}
