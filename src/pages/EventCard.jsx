
import { useNavigate } from "react-router-dom";

const EventCard = ({ eventIp }) => {
  const navigate = useNavigate();

  const handleEventClick = () => {
    navigate(`/event/${eventIp._id}`);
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
      hour12: false,
    });
  };

  return (
    <div
      className="event-card w-full max-w-sm cursor-pointer overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      onClick={handleEventClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter") handleEventClick();
      }}
    >
      {/* Banner */}
      <img
        src={eventIp.bannerImage}
        alt={eventIp.eventName}
        className="event-card-image h-60 w-full object-cover"
      />

      {/* Body */}
      <div className="event-card-body p-4 sm:p-6">
        <span className="rounded-full bg-purple-100 px-4 py-1 text-sm font-medium text-purple-600">
          {eventIp.category}
        </span>

        <h2 className="event-card-title mt-4 text-3xl font-bold text-slate-900">
          {eventIp.eventName}
        </h2>

        {/* Date */}
        <div className="mt-4 flex items-start gap-3 text-gray-600 sm:mt-5">
          <span className="break-words">
            {formatDate(eventIp.dateTime)} •{" "}
            {formatTime(eventIp.dateTime)}
          </span>
        </div>

        {/* Location */}
        <div className="mt-3 flex items-start gap-3 text-gray-600">
          <span className="break-words">{eventIp.location}</span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-3">
          <span className="font-semibold text-black">
            {Number(eventIp.price) === 0
              ? "Free"
              : `₹${eventIp.price}`}
          </span>
        </div>

        <hr className="my-4 sm:my-6" />

        {/* Interested */}
        <p className="text-gray-500">
          {(eventIp.interestedPeopleCount || 0).toLocaleString()} people interested
        </p>
      </div>
    </div>
  );
};

export default EventCard;
