
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { getEvents } from "../services/eventService";

const RecommendationPanelCard = ({ event }) => {
  const navigate = useNavigate();

  const isUserLoggedIn = useSelector(
    (state) => state.auth.isUserLoggedIn
  );

  const handleCardClick = () => {
    navigate(
      isUserLoggedIn ? `/event/${event._id}` : "/login"
    );
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div
      className="w-full cursor-pointer overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) =>
        e.key === "Enter" && handleCardClick()
      }
    >
      {/* Banner */}
      <img
        src={event.bannerImage}
        alt={event.eventName}
        className="h-56 w-full object-cover sm:h-64 lg:h-52"
      />

      {/* Body */}
      <div className="min-w-0 p-4 sm:p-5 lg:p-6">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <span className="rounded-full bg-purple-100 px-4 py-1 text-sm font-medium text-purple-600">
            {event.category}
          </span>

          {event.featured && (
            <span className="rounded-full bg-red-500 px-4 py-1 text-sm font-medium text-white">
              Featured
            </span>
          )}
        </div>

        <h2 className="mt-4 break-words text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
          {event.eventName}
        </h2>

        <div className="mt-4 flex items-start gap-3 text-gray-600 sm:mt-5">
          <span className="break-words">
            {formatDate(event.dateTime)} • {formatTime(event.dateTime)}
          </span>
        </div>

        <div className="mt-3 flex items-start gap-3 text-gray-600">
          <span className="break-words">{event.location}</span>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span className="font-semibold text-black">
            {Number(event.price) === 0
              ? "Free"
              : `₹${event.price}`}
          </span>
        </div>

        <hr className="my-4 sm:my-6" />

        <p className="text-gray-500">
          {(event.interestedPeopleCount || 0).toLocaleString()} people interested
        </p>
      </div>
    </div>
  );
};

function RecommendationPanel() {
  const [recommendedEvents, setRecommendedEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch recommended events
  useEffect(() => {
    const fetchRecommendedEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getEvents({
          limit: 50,
          recommended: true,
        });

        setRecommendedEvents(response.events || []);
      } catch (error) {
        console.error("Recommended events error:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load recommended events."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendedEvents();
  }, []);

  return (
    <div className="flex flex-col items-center">
      <h1 className="m-5 p-5 text-center text-xl font-semibold sm:text-5xl">
        Recommendations
      </h1>

      {loading ? (
        <p className="py-8 text-center text-gray-500">
          Loading recommended events...
        </p>
      ) : error ? (
        <p className="py-8 text-center text-red-500">
          {error}
        </p>
      ) : recommendedEvents.length === 0 ? (
        <p className="py-8 text-center text-gray-500">
          No recommended events available right now.
        </p>
      ) : (
        <div className="grid w-full max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-3 lg:px-8">
          {recommendedEvents.map((event) => (
            <RecommendationPanelCard
              event={event}
              key={event._id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default RecommendationPanel;
