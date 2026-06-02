import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-green-700">
          BusTickets
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-8">

          <Link
            to="/"
            className="text-gray-700 font-medium hover:text-green-700"
          >
            Home
          </Link>

          <Link
            to="/bookings"
            className="text-gray-700 font-medium hover:text-green-700"
          >
            Book
          </Link>

          <Link
            to="/routes"
            className="text-gray-700 font-medium hover:text-green-700"
          >
            Routes
          </Link>

          {currentUser ? (
            <>
              <span className="text-gray-600 font-medium">
                Hi, {currentUser.fullName || currentUser.name}
              </span>

              <button
                onClick={logout}
                className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-green-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-green-700 transition"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="border border-green-600 text-green-700 px-5 py-2 rounded-lg font-medium hover:bg-green-700 hover:text-white transition"
              >
                Sign Up
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}