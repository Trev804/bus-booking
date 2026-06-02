import { useLocation, useParams } from "react-router-dom";
import QRCode from "react-qr-code";

export default function Ticket() {
  const location = useLocation();
  const { id } = useParams();

  // Retrieve the booking data passed through state
  const booking = location.state || {};

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-4">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-lg">

        <h2 className="text-2xl font-bold text-center mb-2">Your Ticket</h2>
        <p className="text-center text-gray-600 mb-4">Booking ID: {id}</p>

        <div className="space-y-3">
          
          <p><strong>From:</strong> {booking.from || "N/A"}</p>
          <p><strong>To:</strong> {booking.to || "N/A"}</p>
          <p><strong>Date:</strong> {booking.date || "N/A"}</p>
          <p><strong>Time:</strong> {booking.time || "N/A"}</p>
          <p><strong>Company:</strong> {booking.company || "N/A"}</p>
          <p><strong>Seats:</strong> {booking.seats || "N/A"}</p>
          <p><strong>Phone:</strong> {booking.phone || "N/A"}</p>
          <p><strong>ID Card:</strong> {booking.idCard || "N/A"}</p>
          <p><strong>Payment Method:</strong> {booking.paymentMethod || "N/A"}</p>
          <p className="text-green-700 font-bold text-lg">
            Total Price: {booking.price || 0} XAF
          </p>

        </div>

        <div className="mt-6 flex justify-center">
          <QRCode
            value={JSON.stringify({
              id,
              ...booking,
            })}
            size={180}
          />
        </div>

        <p className="text-center mt-4 text-gray-600">Show this ticket at the station</p>

      </div>
    </div>
  );
}