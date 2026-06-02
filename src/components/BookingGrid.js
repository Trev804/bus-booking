import React, { useState } from "react";
import AddBookingForm from "./AddBookingForm";

// initial demo bookings
const demoBookings = [
  { id: "b1", route: "Douala → Yaoundé", passengerName: "Alice", amount: 6.5 },
  { id: "b2", route: "Bafoussam → Douala", passengerName: "Trevor", amount: 8 },
];

export default function BookingGrid() {
  const [bookings, setBookings] = useState(demoBookings);

  const handleAddBooking = (newBooking) => {
    setBookings([newBooking, ...bookings]); // add to top
  };

  return (
    <div>
      <AddBookingForm onAddBooking={handleAddBooking} />

      {bookings.map((b) => (
        <div key={b.id} style={{ border: "1px solid #ccc", padding: 12, borderRadius: 8, marginBottom: 12 }}>
          <h4>{b.route}</h4>
          <p>Passenger: {b.passengerName}</p>
          <p>Amount: ${b.amount}</p>
        </div>
      ))}
    </div>
  );
}