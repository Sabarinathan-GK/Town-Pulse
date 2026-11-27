
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getEvents } from "../services/eventService";

function FeatureEvents() {
  const navigate = useNavigate();

  const isUserLoggedIn = useSelector(
    (state) => state.auth.isUserLoggedIn
  );

  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch featured events
  useEffect(() => {
    const fetchFeaturedEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getEvents({
          limit: 50,
          featured: true,
        });

        setFeaturedEvents(response.events || []);
      } catch (error) {
        console.error("Featured events error:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load featured events."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedEvents();
  }, []);

  const handleEventClick = (eventId) => {
    if (isUserLoggedIn) {
      navigate(`/event/${eventId}`);
    } else {
      navigate("/login");
    }
  };

  const formatDate = (dateTime) => {
    return new Date(dateTime).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="mb-2 font-semibold text-blue-600">
            HANDPICKED FOR YOU
          </p>

          <h2 className="text-3xl font-bold text-gray-900">
            Featured Events
          </h2>

          <p className="mt-2 text-gray-500">
            Don't miss these popular experiences.
          </p>
        </div>
      </div>

      {loading ? (
        <p className="py-8 text-center text-gray-500">
          Loading featured events...
        </p>
      ) : error ? (
        <p className="py-8 text-center text-red-500">
          {error}
        </p>
      ) : featuredEvents.length === 0 ? (
        <p className="py-8 text-center text-gray-500">
          No featured events available right now.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => (
            <div
              key={event._id}
              onClick={() => handleEventClick(event._id)}
              className="cursor-pointer overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Event Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={event.bannerImage}
                  alt={event.eventName}
                  className="h-full w-full object-cover"
                />

                <span className="absolute left-3 top-3 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                  {event.category}
                </span>
              </div>

              {/* Event Details */}
              <div className="p-5">
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {event.eventName}
                </h3>

                <div className="space-y-2 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold">Date:</span>{" "}
                    {formatDate(event.dateTime)}
                  </p>

                  <p>
                    <span className="font-semibold">Location:</span>{" "}
                    {event.location}
                  </p>

                  <p>
                    <span className="font-semibold">Price:</span>{" "}
                    {Number(event.price) === 0
                      ? "Free"
                      : `₹${event.price}`}
                  </p>

                  <p>
                    <span className="font-semibold">Interested:</span>{" "}
                    {event.interestedPeopleCount || 0} people
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEventClick(event._id);
                  }}
                  className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700"
                >
                  View Event
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default FeatureEvents;
