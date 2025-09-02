// src/components/reusables/Header.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Events", path: "/event" },
  ];

  // ✅ Function to check token
  const checkLogin = () => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  };

  // ✅ Check login on mount + listen for storage changes
  useEffect(() => {
    checkLogin();
    window.addEventListener("storage", checkLogin);

    return () => {
      window.removeEventListener("storage", checkLogin);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    // trigger storage event for other tabs/components
    window.dispatchEvent(new Event("storage"));
    navigate("/login");
  };

  return (
    <header className="bg-blue-700 text-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 flex justify-between items-center h-16">
        {/* Logo / Title */}
        <div className="text-2xl font-bold cursor-pointer">
          <Link to="/">Dept. Info Board</Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="hover:text-gray-200 transition-colors font-medium"
            >
              {link.name}
            </Link>
          ))}

          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="ml-4 px-4 py-2 bg-white text-blue-700 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="ml-2 px-4 py-2 border border-white rounded-full font-semibold hover:bg-white hover:text-blue-700 transition-colors"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="ml-4 px-4 py-2 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          )}
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-700 text-white px-6 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="block py-2 hover:text-gray-200 font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="block mt-2 py-2 px-4 bg-white text-blue-700 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block mt-2 py-2 px-4 border border-white rounded-full font-semibold hover:bg-white hover:text-blue-700 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={() => {
                handleLogout();
                setIsOpen(false);
              }}
              className="block mt-2 py-2 px-4 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  );
}
