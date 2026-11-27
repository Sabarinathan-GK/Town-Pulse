
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBookingById } from "../services/bookingService";

const BookingConfirmation = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await getBookingById(id);
        setBooking(response.booking);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Unable to load booking details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading booking details...
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-red-600">{error || "Booking not found"}</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 rounded-lg bg-purple-600 px-5 py-2 text-white"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-sm">

        <div className="text-center">
          <div className="text-5xl text-green-600">✓</div>

          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Booking Created!
          </h1>

          <p className="mt-2 text-gray-500">
            Your booking details are below.
          </p>
        </div>

        <div className="mt-8 space-y-4 border-t border-b py-6">

          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Event</span>
            <span className="font-semibold text-right">
              {booking.event?.eventName}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Tickets</span>
            <span className="font-semibold">
              {booking.ticketQuantity}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Ticket Price</span>
            <span className="font-semibold">
              ₹{booking.ticketPrice}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Total Amount</span>
            <span className="font-bold text-lg">
              ₹{booking.totalAmount}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Booking Status</span>
            <span className="font-semibold">
              {booking.bookingStatus}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Payment Status</span>
            <span className="font-semibold">
              {booking.paymentStatus}
            </span>
          </div>

          <div>
            <p className="text-gray-500">Booking ID</p>
            <p className="mt-1 break-all text-sm font-medium">
              {booking._id}
            </p>
          </div>

        </div>

        <button
          onClick={() => navigate("/")}
          className="mt-6 w-full rounded-xl bg-purple-600 py-3 font-semibold text-white hover:bg-purple-700"
        >
          Back to Home
        </button>

      </div>
    </div>
  );
};

export default BookingConfirmation;
