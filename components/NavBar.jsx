import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // 🔑 check login
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  // HOME CLICK HANDLER
  const handleHomeClick = () => {
    if (isLoggedIn) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-gray-900 text-gray-100 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
         <Link to="/">
        <h1 className="text-3xl font-extrabold tracking-wide cursor-pointer"
            onClick={handleHomeClick}>
          <span className="text-orange-500">Ti</span>
          <span className="text-gray-100">mora</span>
        </h1>
</Link>
        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-10 font-medium text-gray-300">
          <li
            onClick={handleHomeClick}
            className="hover:text-orange-500 transition cursor-pointer"
          >
            Home
          </li>
          <li className="hover:text-orange-500 transition cursor-pointer">
            <Link to="/about">About Us</Link>
          </li>
          <li className="hover:text-orange-500 transition cursor-pointer">
            <Link to="/contact">Contact Us</Link>
          </li>
        </ul>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex gap-4">
          {!isLoggedIn ? (
            <>
              <Link to="/login">
                <button className="px-5 py-2 border border-orange-500 text-orange-500 rounded-full hover:bg-orange-500 hover:text-gray-900 transition">
                  Login
                </button>
              </Link>
              <Link to="/signup">
                <button className="px-5 py-2 bg-orange-500 text-gray-900 rounded-full hover:bg-orange-600 transition font-semibold">
                  Sign Up
                </button>
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-5 py-2 bg-red-500 rounded-full hover:bg-red-600 transition font-semibold"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-orange-500"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gray-800 px-6 py-6 space-y-5">
          <p
            onClick={handleHomeClick}
            className="block hover:text-orange-500 cursor-pointer"
          >
            Home
          </p>
          <Link to="/about" className="block hover:text-orange-500">
            About Us
          </Link>
          <Link to="/contact" className="block hover:text-orange-500">
            Contact Us
          </Link>

          {/* Mobile Auth Buttons */}
          <div className="flex flex-col gap-4 mt-4">
            {!isLoggedIn ? (
              <>
                <Link to="/login">
                  <button className="px-5 py-2 border border-orange-500 text-orange-500 rounded-full w-full">
                    Login
                  </button>
                </Link>
                <Link to="/signup">
                  <button className="px-5 py-2 bg-orange-500 text-gray-900 rounded-full w-full font-semibold">
                    Sign Up
                  </button>
                </Link>
              </>
            ) : (
              <button
                onClick={handleLogout}
                className="px-5 py-2 bg-red-500 rounded-full w-full font-semibold"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
