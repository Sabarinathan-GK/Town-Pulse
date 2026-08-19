import React from "react";
import {
  FiCalendar,
  FiMapPin,
  FiDollarSign,
  FiBookmark
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function EventCardDetail({ eventIp }) {

  const navigate = useNavigate();

  const handleEventClick = () => {
    navigate(`/event/${eventIp.id}`);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric"
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit"
    });
  };

  return (
    <div
      onClick={handleEventClick}
      className="relative bg-white rounded-3xl overflow-hidden shadow-md
                 cursor-pointer transition-all duration-300
                 hover:-translate-y-2 hover:shadow-xl"
    >

      {/* Image */}
      <div className="relative">

        <img
          src={eventIp.bannerImage}
          alt={eventIp.eventName}
          className="w-full h-60 object-cover"
        />

        {/* Category */}
        <span className="absolute top-4 left-4 bg-purple-100
                         text-purple-600 px-4 py-2 rounded-full
                         text-sm font-medium">
          {eventIp.category}
        </span>

        {/* Bookmark */}
        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="absolute top-4 right-4 bg-white p-3
                     rounded-full shadow-md hover:bg-gray-100"
        >
          <FiBookmark size={20} />
        </button>

      </div>


      {/* Content */}
      <div className="p-6">

        <h2 className="text-2xl font-bold text-gray-900">
          {eventIp.eventName}
        </h2>

        <div className="flex items-center gap-3 mt-5 text-gray-600">
          <FiCalendar />
          <span>
            {formatDate(eventIp.dateTime)} ·{" "}
            {formatTime(eventIp.dateTime)}
          </span>
        </div>

        <div className="flex items-center gap-3 mt-3 text-gray-600">
          <FiMapPin />
          <span>{eventIp.location}</span>
        </div>

        <div className="flex items-center gap-3 mt-3">
          <FiDollarSign />

          <span className="font-semibold">
            {eventIp.price === 0
              ? "Free"
              : `₹${eventIp.price}`}
          </span>
        </div>

        <hr className="my-5" />

        <p className="text-gray-500">
          {eventIp.interestedPeopleCount.toLocaleString()} people interested
        </p>

      </div>

    </div>
  );
}

export default EventCardDetail;