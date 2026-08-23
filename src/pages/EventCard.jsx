// import {
//   FiCalendar,
//   FiMapPin,
//   FiDollarSign,
// } from "react-icons/fa";

import { useNavigate } from "react-router-dom";


const EventCard = (props) => {
  const navigate = useNavigate();

  const handleEventClick = () => {
    navigate(`/event/${props.eventIp.id}`);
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
    <div className="event-card w-full max-w-sm overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl" key={props.index} onClick={handleEventClick}>
      {/* Banner */}
      <img
        src={props.eventIp.bannerImage}
        alt={props.eventIp.eventIpName}
        className="event-card-image h-60 w-full object-cover"
      />

      {/* Body */}
      <div className="event-card-body p-4 sm:p-6">
        {/* Category */}
        <span className="rounded-full bg-purple-100 px-4 py-1 text-sm font-medium text-purple-600">
          {props.eventIp.category}
        </span>

        {/* Title */}
        <h2 className="event-card-title mt-4 text-3xl font-bold text-slate-900">
          {props.eventIp.eventName}
        </h2>

        {/* Date */}
        <div className="mt-4 flex items-start gap-3 text-gray-600 sm:mt-5">
          {/* <FiCalendar className="text-xl" /> */}
          <span className="break-words">
            {formatDate(props.eventIp.dateTime)} • {formatTime(props.eventIp.dateTime)}
          </span>
        </div>

        {/* Location */}
        <div className="mt-3 flex items-start gap-3 text-gray-600">
          {/* <FiMapPin className="text-xl" /> */}
          <span className="break-words">{props.eventIp.location}</span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-3">
          {/* <FiDollarSign className="text-xl text-gray-600" /> */}

          <span className="font-semibold text-black">
            {props.eventIp.price === 0 ? "Free" : `₹${props.eventIp.price}`}
          </span>
        </div>

        <hr className="my-4 sm:my-6" />

        {/* Interested */}
        <p className="text-gray-500">
          {props.eventIp.interestedPeopleCount.toLocaleString()} people interested
        </p>
      </div>
    </div>
  );
};

export default EventCard;