import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  collection,
  getDocs,
  query,
  where,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

export default function Bookings() {
  const { currentUser } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const passed = location.state || null;

  const [phone, setPhone] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [payLoading, setPayLoading] = useState(false);

  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);

  useEffect(() => {
    if (!currentUser) return;

    const fetchBookings = async () => {
      setLoadingBookings(true);
      try {
        const q = query(
          collection(db, "bookings"),
          where("userId", "==", currentUser.uid)
        );
        const snap = await getDocs(q);
        const data = [];
        snap.forEach((doc) => {
          const d = doc.data();
          data.push({
            id: doc.id,
            from: d.from || "Unknown",
            to: d.to || "Unknown",
            date: d.date || "N/A",
            time: d.time || "N/A",
            company: d.company || "N/A",
            price: d.price || 0,
            seats: d.seats || 1,
            status: d.status || "Pending",
            phone: d.phone || "",
            idNumber: d.idNumber || "",
            createdAt: d.createdAt || null,
          });
        });
        setBookings(data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      }
      setLoadingBookings(false);
    };

    fetchBookings();
  }, [currentUser]);

  const calcTotal = () => {
    if (!passed) return 0;
    const price = passed.bus && passed.bus.price ? Number(passed.bus.price) : 0;
    const seats = passed.search && passed.search.seats ? Number(passed.search.seats) : 1;
    return price * seats;
  };

  const handlePayAndSave = async () => {
    if (!phone || phone.trim().length < 6) {
      alert("Please enter a valid phone number.");
      return;
    }
    if (!idNumber || idNumber.trim().length < 3) {
      alert("Please enter a valid ID card number.");
      return;
    }
    if (!passed || !passed.bus || !passed.search) {
      alert("No trip selected to reserve.");
      return;
    }
    if (!currentUser) {
      alert("You must be logged in to reserve.");
      return;
    }

    setPayLoading(true);

    try {
      const bookingDoc = {
        userId: currentUser.uid,
        from: passed.search.from || "Unknown",
        to: passed.search.to || "Unknown",
        date: passed.search.date || "N/A",
        time: passed.bus.time || "N/A",
        company: passed.bus.company || "N/A",
        price: passed.bus.price || 0,
        seats: passed.search.seats || 1,
        phone: phone,
        idNumber: idNumber,
        status: "Paid",
        createdAt: serverTimestamp(),
      };

      // Save booking
      await addDoc(collection(db, "bookings"), bookingDoc);

      alert("Payment successful. Your booking is confirmed.");
      navigate("/bookings", { replace: true });
    } catch (err) {
      console.error("Error saving booking:", err);
      alert("Could not complete reservation. Try again.");
    }

    setPayLoading(false);
  };

  if (passed && passed.bus && passed.search) {
    const bus = passed.bus;
    const search = passed.search;
    const total = calcTotal();

    return (
      <div style={{ maxWidth: "700px", margin: "0 auto", padding: "20px" }}>
        <h1 style={{ fontSize: "1.6rem", fontWeight: "bold" }}>Confirm Reservation</h1>

        <div style={{ background: "#fff", padding: "14px", borderRadius: "8px", marginTop: "16px", boxShadow: "0 0 6px rgba(0,0,0,0.08)" }}>
          <h2 style={{ marginBottom: "8px" }}>Trip Summary</h2>
          <p><strong>From:</strong> {search.from}</p>
          <p><strong>To:</strong> {search.to}</p>
          <p><strong>Date:</strong> {search.date}</p>
          <p><strong>Departure Time:</strong> {bus.time}</p>
          <p><strong>Company:</strong> {bus.company}</p>
          <p><strong>Seats:</strong> {search.seats}</p>
          <p style={{ marginTop: "8px", fontWeight: "bold" }}>Total: {total} FCFA</p>
        </div>

        <div style={{ background: "#fff", padding: "14px", borderRadius: "8px", marginTop: "16px", boxShadow: "0 0 6px rgba(0,0,0,0.08)" }}>
          <h2 style={{ marginBottom: "8px" }}>Your Details</h2>

          <label>Phone Number</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
            style={{ width: "100%", padding: "8px", marginTop: "6px", marginBottom: "10px" }}
          />

          <label>ID Card Number</label>
          <input
            type="text"
            value={idNumber}
            onChange={(e) => setIdNumber(e.target.value)}
            placeholder="Enter ID card number"
            style={{ width: "100%", padding: "8px", marginTop: "6px", marginBottom: "10px" }}
          />

          <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
            <button
              onClick={handlePayAndSave}
              disabled={payLoading}
              style={{ padding: "10px 14px", background: "#16a34a", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}
            >
              {payLoading ? "Processing..." : "Pay & Confirm"}
            </button>

            <button
              onClick={() => navigate(-1)}
              style={{ padding: "10px 14px", background: "#e5e7eb", color: "#111827", border: "none", borderRadius: "6px", cursor: "pointer" }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ fontSize: "1.6rem", fontWeight: "bold" }}>My Bookings</h1>

      <div style={{ marginTop: "12px" }}>
        {loadingBookings ? (
          <p>Loading your bookings...</p>
        ) : bookings.length === 0 ? (
          <div>
            <p>No bookings yet.</p>
            <Link to="/" style={{ color: "#16a34a", textDecoration: "underline" }}>
              Go to dashboard
            </Link>
          </div>
        ) : (
          bookings.map(function(b) {
            return (
              <div key={b.id} style={{ background: "#fff", padding: "12px", borderRadius: "8px", marginBottom: "10px", boxShadow: "0 0 5px rgba(0,0,0,0.05)" }}>
                <p><strong>Route:</strong> {b.from} → {b.to}</p>
                <p><strong>Date:</strong> {b.date}</p>
                <p><strong>Time:</strong> {b.time}</p>
                <p><strong>Company:</strong> {b.company}</p>
                <p><strong>Seats:</strong> {b.seats}</p>
                <p><strong>Price:</strong> {b.price} FCFA</p>
                <p><strong>Status:</strong> {b.status}</p>

                <Link to={"/bookings/" + b.id} style={{ color: "#16a34a", textDecoration: "underline" }}>
                  View Ticket
                </Link>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
