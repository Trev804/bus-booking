import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Bookings from "./pages/Bookings";
import Ticket from "./pages/ticket";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import BusBot from "./components/Busbot";
import "./index.css";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="pt-20">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <Bookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ticket/:id"
            element={
              <ProtectedRoute>
                <Ticket />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      <BusBot />
    </div>
  );
}

export default App;