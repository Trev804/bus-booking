import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";
import { collection, addDoc, onSnapshot, query, where } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
    seats: 1,
  });

  const [reserveData, setReserveData] = useState({
    phone: "",
    idCard: "",
    paymentMethod: "Pay on Arrival",
  });

  const [selectedBus, setSelectedBus] = useState(null);
  const [results, setResults] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showReserveModal, setShowReserveModal] = useState(false);

  
  const buses = [
    { id: 1, company: "Finex", time: "8:00 AM", price: 3500 },
    { id: 2, company: "General Express", time: "10:00 AM", price: 4000 },
    { id: 3, company: "Musango", time: "12:00 PM", price: 3000 },
  ];

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleReserveChange = (e) => {
    setReserveData({ ...reserveData, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    if (!formData.from || !formData.to || !formData.date) {
      alert("Please fill all required fields.");
      return;
    }
    setResults(buses);
  };

  const handlePay = async () => {
    if (!selectedBus) return;

    if (
      !formData.from ||
      !formData.to ||
      !formData.date ||
      !reserveData.phone ||
      !reserveData.idCard
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    const newBooking = {
      userId: currentUser.uid,
      from: formData.from,
      to: formData.to,
      date: formData.date,
      seats: formData.seats,
      time: selectedBus.time,
      company: selectedBus.company,
      price: selectedBus.price * Number(formData.seats),
      phone: reserveData.phone,
      idCard: reserveData.idCard,
      paymentMethod: reserveData.paymentMethod,
      createdAt: new Date(),
    };

    try {
      const docRef = await addDoc(collection(db, "bookings"), newBooking);

      setBookings([...bookings, { id: docRef.id, ...newBooking }]);
      setShowReserveModal(false);
      setReserveData({ phone: "", idCard: "", paymentMethod: "Pay on Arrival" });
      setResults([]);

      navigate(`/ticket/${docRef.id}`, {
        state: { id: docRef.id, ...newBooking },
      });

    } catch (err) {
      console.log("Error saving booking:", err);
      alert("Failed to book. Try again.");
    }
  };

  useEffect(() => {
    if (!currentUser) return;

    const q = query(
      collection(db, "bookings"),
      where("userId", "==", currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const userBookings = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBookings(userBookings);
    });

    return unsubscribe;
  }, [currentUser]);

  return (
    <div className="min-h-screen p-6 mt-16">

      {/* Search Form */}
      <div className="bg-white p-6 rounded-xl shadow-md max-w-3xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Search for a Bus</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input name="from" placeholder="From" onChange={handleFormChange}
            className="border p-3 rounded-lg" />

          <input name="to" placeholder="To" onChange={handleFormChange}
            className="border p-3 rounded-lg" />

          <input name="date" type="date" onChange={handleFormChange}
            className="border p-3 rounded-lg" />
            <input name="seats" type="number" min="1" onChange={handleFormChange}
            className="border p-3 rounded-lg" placeholder="Seats" />
        </div>

        <button onClick={handleSearch}
          className="w-full bg-green-600 text-white p-3 rounded-lg mt-4">
          Search Buses
        </button>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="mt-6 max-w-3xl mx-auto">
          <h3 className="text-lg font-bold mb-2">Available Buses</h3>
          {results.map((bus) => (
            <div key={bus.id}
              className="bg-white p-4 rounded-xl shadow-md flex justify-between items-center mb-3">
              <div>
                <p className="font-bold">{bus.company}</p>
                <p>{bus.time}</p>
                <p className="text-green-700 font-bold">{bus.price} XAF</p>
              </div>
              <button
                onClick={() => {
                  setSelectedBus(bus);
                  setShowReserveModal(true);
                }}
                className="bg-green-600 text-white px-4 py-2 rounded-lg">
                Book
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Reserve Modal */}
      {showReserveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center px-4">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-md w-full">

            <h2 className="text-xl font-bold mb-4">Enter Passenger Details</h2>

            <input
              name="phone"
              placeholder="Phone Number"
              onChange={handleReserveChange}
              className="w-full p-3 border rounded-lg mb-3"
            />

            <input
              name="idCard"
              placeholder="National ID Card No."
              onChange={handleReserveChange}
              className="w-full p-3 border rounded-lg mb-3"
            />

            <select
              name="paymentMethod"
              onChange={handleReserveChange}
              className="w-full p-3 border rounded-lg mb-3"
            >
              <option>Orange Money</option>
              <option>MTN MOMO</option>
              <option>Visa Card</option>
              <option>Pay on Arrival</option>
            </select>

            <button
              onClick={handlePay}
              className="w-full bg-green-600 text-white p-3 rounded-lg"
            >
              Confirm Booking
            </button>

            <button
              onClick={() => setShowReserveModal(false)}
              className="w-full text-center mt-3 text-red-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}