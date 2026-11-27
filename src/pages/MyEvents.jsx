
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiBookmark } from "react-icons/fi";

import { getMyBookings } from "../services/bookingService";
import EventCard from "./EventCard";

function MyEvents() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch booked events
  useEffect(() => {
    const fetchMyBookings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getMyBookings();

        setBookings(response.bookings || []);
      } catch (error) {
        console.error("Fetch bookings error:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load your bookings."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMyBookings();
  }, []);

  // Search booked events
  const filteredBookings = bookings.filter((booking) =>
    booking.event?.eventName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-100">

      {/* Header */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">

          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
              <FiTicket size={28} />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                My Events
              </h1>

              <p className="mt-2 text-gray-500">
                Manage your booked events and tickets
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">

        {/* Search Header */}
        <div className="mb-8 rounded-2xl border bg-white p-5">

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                My Booked Events
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {bookings.length} bookings found
              </p>
            </div>

            {/* Search */}
            <div className="relative">
              <FiSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search booked events..."
                className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-purple-500 md:w-80"
              />
            </div>

          </div>
        </div>

        {/* Booked Events */}
        {loading ? (
          <p className="py-10 text-center text-gray-500">
            Loading your bookings...
          </p>
        ) : error ? (
          <p className="py-10 text-center text-red-500">
            {error}
          </p>
        ) : filteredBookings.length > 0 ? (

          <div className="grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">

            {filteredBookings.map((booking) => (
              <div key={booking._id} className="space-y-3">

                {/* Event Card */}
                {booking.event ? (
                  <EventCard eventIp={booking.event} />
                ) : (
                  <div className="rounded-xl border bg-white p-5 text-gray-500">
                    Event details are unavailable.
                  </div>
                )}

                {/* Booking Information */}
                <div className="rounded-xl border bg-white p-4 shadow-sm">

                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">
                      Tickets Booked
                    </span>

                    <span className="font-semibold text-gray-900">
                      {booking.ticketQuantity}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between">
                    <span className="text-sm text-gray-500">
                      Total Amount
                    </span>

                    <span className="font-semibold text-gray-900">
                      ₹{booking.totalAmount}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between">
                    <span className="text-sm text-gray-500">
                      Booking Status
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        booking.bookingStatus === "Confirmed"
                          ? "bg-green-100 text-green-700"
                          : booking.bookingStatus === "Cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {booking.bookingStatus}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between">
                    <span className="text-sm text-gray-500">
                      Payment Status
                    </span>

                    <span className="text-sm font-medium text-gray-700">
                      {booking.paymentStatus}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/booking/${booking._id}`)
                    }
                    className="mt-4 w-full rounded-lg bg-purple-600 py-2.5 font-medium text-white transition hover:bg-purple-700"
                  >
                    View Booking
                  </button>

                </div>

              </div>
            ))}

          </div>

        ) : search ? (
          <p className="py-10 text-center text-gray-500">
            No booked events match your search.
          </p>
        ) : (
          <EmptyMyEvents
            onExplore={() => navigate("/explore")}
          />
        )}

      </div>
    </div>
  );
}

// Empty Bookings Component
function EmptyMyEvents({ onExplore }) {
  return (
    <div className="rounded-2xl border bg-white py-20 text-center">

      <div className="flex justify-center">
        <div className="rounded-full bg-purple-100 p-5 text-purple-600">
          <FiBookmark size={40} />
        </div>
      </div>

      <h2 className="mt-6 text-2xl font-semibold text-gray-900">
        No booked events
      </h2>

      <p className="mx-auto mt-2 max-w-md text-gray-500">
        You haven't booked any events yet. Explore events
        and book your tickets to see them here.
      </p>

      <button
        onClick={onExplore}
        className="mt-6 rounded-xl bg-purple-600 px-6 py-3 font-medium text-white transition hover:bg-purple-700"
      >
        Explore Events
      </button>

    </div>
  );
}

export default MyEvents;
