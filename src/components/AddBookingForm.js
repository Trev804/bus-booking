import React, { useState } from "react";

export default function AddBookingForm({ onAddBooking }) {
  const [route, setRoute] = useState("");
  const [passengerName, setPassengerName] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!route  ||!passengerName ||  !amount) return alert("All fields are required");

    const newBooking = {
      id: Date.now().toString(), // simple unique ID
      route,
      passengerName,
      amount: parseFloat(amount),
    };

    onAddBooking(newBooking);

    // reset form
    setRoute("");
    setPassengerName("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20, padding: 10, border: "1px solid #ccc", borderRadius: 8 }}>
      <h3>Create a Booking</h3>
      <div>
        <label>Route:</label><br/>
        <input value={route} onChange={(e) => setRoute(e.target.value)} placeholder="Douala → Yaoundé" />
      </div>
      <div>
        <label>Passenger Name:</label><br/>
        <input value={passengerName} onChange={(e) => setPassengerName(e.target.value)} placeholder="Your name" />
      </div>
      <div>
        <label>Amount:</label><br/>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount in USD" type="number" step="0.01" />
      </div>
      <button type="submit" style={{ marginTop: 10 }}>Add Booking</button>
    </form>
  );
}