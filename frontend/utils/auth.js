// src/utils/auth.js
import jwtDecode from "jwt-decode";

/**
 * Get a valid token from localStorage (removes it if expired/invalid).
 */
export function getValidToken() {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode(token); // { exp, iat, id, email, role }
    const now = Date.now() / 1000;

    if (decoded.exp && decoded.exp < now) {
      // token expired
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return null;
    }

    return token;
  } catch (err) {
    // invalid token
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return null;
  }
}



