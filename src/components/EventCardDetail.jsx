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
          className="h-48 w-full object-cover sm:h-60"
        />

        {/* Category */}
        <span className="absolute top-4 left-4 bg-purple-100
                         text-purple-600 px-3 py-1.5 rounded-full
                         text-sm font-medium">
          {eventIp.category}
        </span>

        {/* Bookmark */}
        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
                     className="absolute right-3 top-3 bg-white p-2.5
                     rounded-full shadow-md hover:bg-gray-100"
        >
          <FiBookmark size={20} />
        </button>

      </div>


      {/* Content */}
      <div className="p-4 sm:p-6">

        <h2 className="break-words text-xl font-bold text-gray-900 sm:text-2xl">
          {eventIp.eventName}
        </h2>

        <div className="mt-4 flex items-start gap-3 text-gray-600 sm:mt-5">
          <FiCalendar />
          <span className="break-words">
            {formatDate(eventIp.dateTime)} ·{" "}
            {formatTime(eventIp.dateTime)}
          </span>
        </div>

        <div className="mt-3 flex items-start gap-3 text-gray-600">
          <FiMapPin />
          <span className="break-words">{eventIp.location}</span>
        </div>

        <div className="flex items-center gap-3 mt-3">
          <FiDollarSign />

          <span className="font-semibold">
            {eventIp.price === 0
              ? "Free"
              : `₹${eventIp.price}`}
          </span>
        </div>

        <hr className="my-4 sm:my-5" />

        <p className="text-gray-500">
          {eventIp.interestedPeopleCount.toLocaleString()} people interested
        </p>

      </div>

    </div>
  );
}

export default EventCardDetail;