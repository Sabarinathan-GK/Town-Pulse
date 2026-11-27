
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEventById } from "../services/eventService";
import { createBooking } from "../services/bookingService";

const TicketBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch event details
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await getEventById(id);
        setEvent(response.event || response);
      } catch (error) {
        setError(
          error.response?.data?.message || "Unable to load event details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const ticketPrice = Number(event?.price) || 0;
  const totalAmount = ticketPrice * quantity;

  // Handle booking
  const handleBooking = async () => {
    try {
      setBookingLoading(true);
      setError("");

      const response = await createBooking({
        eventId: id,
        ticketQuantity: quantity,
      });

      navigate(`/booking/${response.booking._id}`);
    } catch (error) {
      setError(
        error.response?.data?.message || "Booking failed. Please try again."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading event details...
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error || "Event not found"}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-100 px-4 py-10">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm p-6">

        <h1 className="text-2xl font-bold text-zinc-800 mb-6">
          Book Your Tickets
        </h1>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-zinc-800">
            {event.eventName}
          </h2>

          <p className="text-sm text-zinc-500 mt-2">
            {new Date(event.dateTime).toLocaleString()}
          </p>

          <p className="text-sm text-zinc-500">
            {event.location}
          </p>
        </div>

        <div className="border-t border-b border-zinc-200 py-5">
          <div className="flex justify-between items-center">
            <div>
              <p className="font-medium text-zinc-800">Standard Ticket</p>
              <p className="text-sm text-zinc-500">
                ₹{ticketPrice.toFixed(2)} per ticket
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                disabled={quantity <= 1}
                className="w-9 h-9 rounded-lg border border-zinc-300 disabled:opacity-40"
              >
                -
              </button>

              <span className="font-semibold w-5 text-center">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.min(10, prev + 1))}
                disabled={quantity >= 10}
                className="w-9 h-9 rounded-lg border border-zinc-300 disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center py-5">
          <span className="text-zinc-600">Total Amount</span>
          <span className="text-2xl font-bold text-zinc-900">
            {ticketPrice === 0 ? "FREE" : `₹${totalAmount.toFixed(2)}`}
          </span>
        </div>

        {error && (
          <p className="text-sm text-red-600 mb-4">{error}</p>
        )}

        <button
          type="button"
          onClick={handleBooking}
          disabled={bookingLoading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg disabled:opacity-50"
        >
          {bookingLoading ? "Processing..." : "Confirm Booking"}
        </button>

      </div>
    </div>
  );
};

export default TicketBooking;
