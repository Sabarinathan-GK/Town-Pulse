import React from 'react'
import { events } from '../assets/Eventdetails'
import EventCard from './EventCard'

export const FeatureEventCards = (props) => {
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
    <div className="w-1xl overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl m-10" key={props.index}>
      <div className="flex">
        <div>
          {/* Banner */}
          <img
            src={props.eventIp.bannerImage}
            alt={props.eventIp.eventIpName}
            className="h-90 w-80 object-cover"
          />
        </div>

        {/* Body */}
        <div className="p-6">

          <div className="flex items-center gap-5">
            {/* Category */}
            <span className="rounded-full bg-purple-100 px-4 py-1 text-sm font-medium text-purple-600">
              {props.eventIp.category}
            </span>

            {/* featured */}
            {(props.eventIp.featured) ? <span className="w-max-7xl rounded-full bg-red-500 px-4 py-1 text-sm font-medium text-white">featured</span> : ""}

          </div>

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
    </div>
  );
}




function FeatureEvents() {
  return (
    <div className='flex flex-col items-center'>
      <h1 className="text-6xl m-5 p-3">Feature Events</h1>
      <div className='grid grid-cols-2 items-center'>
        {
          events.map((eventInput, index) => {
            if (eventInput.featured) {
              return <FeatureEventCards eventIp={eventInput} index={index} />
            }
          })
        }
      </div>
    </div>
  )
}

export default FeatureEvents