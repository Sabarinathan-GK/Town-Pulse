// import {
//   FiCalendar,
//   FiMapPin,
//   FiDollarSign,
// } from "react-icons/fa";

import { events } from "../assets/Eventdetails";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import EventCardDetail from "../components/EventCardDetail";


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
    <div className="max-w-sm overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl" key={props.index} onClick={handleEventClick}>
      {/* Banner */}
      <img
        src={props.eventIp.bannerImage}
        alt={props.eventIp.eventIpName}
        className="h-60 w-full object-cover"
      />

      {/* Body */}
      <div className="p-6">
        {/* Category */}
        <span className="rounded-full bg-purple-100 px-4 py-1 text-sm font-medium text-purple-600">
          {props.eventIp.category}
        </span>

        {/* Title */}
        <h2 className="mt-4 text-3xl font-bold text-slate-900">
          {props.eventIp.eventName}
        </h2>

        {/* Date */}
        <div className="mt-5 flex items-center gap-3 text-gray-600">
          {/* <FiCalendar className="text-xl" /> */}
          <span>
            {formatDate(props.eventIp.dateTime)} • {formatTime(props.eventIp.dateTime)}
          </span>
        </div>

        {/* Location */}
        <div className="mt-3 flex items-center gap-3 text-gray-600">
          {/* <FiMapPin className="text-xl" /> */}
          <span>{props.eventIp.location}</span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-3">
          {/* <FiDollarSign className="text-xl text-gray-600" /> */}

          <span className="font-semibold text-black">
            {props.eventIp.price === 0 ? "Free" : `₹${props.eventIp.price}`}
          </span>
        </div>

        <hr className="my-6" />

        {/* Interested */}
        <p className="text-gray-500">
          {props.eventIp.interestedPeopleCount.toLocaleString()} people interested
        </p>
      </div>
    </div>
  );
};

export default EventCard;