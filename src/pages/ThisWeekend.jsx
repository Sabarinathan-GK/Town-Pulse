import React from 'react'
import { useState } from 'react';
import { useMemo } from "react";
import { events } from '../assets/Eventdetails';
import EventCard from './EventCard';



const ThisWeekEventCard = (props) => {
  {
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
      <div className="max-w-sm overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl m-5" key={props.index}>
        {/* Banner */}
        <img
          src={props.event.bannerImage}
          alt={props.event.eventIpName}
          className="h-60 w-full object-cover"
        />

        {/* Body */}
        <div className="p-6">
          <div className="flex items-center gap-5">
            {/* Category */}
            <span className="rounded-full bg-purple-100 px-4 py-1 text-sm font-medium text-purple-600">
              {props.event.category}
            </span>

            {/* featured */}
            {(props.event.featured) ? <span className="w-max-7xl rounded-full bg-red-500 px-4 py-1 text-sm font-medium text-white">featured</span> : ""}
          </div>

          {/* Title */}
          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            {props.event.eventName}
          </h2>

          {/* Date */}
          <div className="mt-5 flex items-center gap-3 text-gray-600">
            {/* <FiCalendar className="text-xl" /> */}
            <span>
              {formatDate(props.event.dateTime)} • {formatTime(props.event.dateTime)}
            </span>
          </div>

          {/* Location */}
          <div className="mt-3 flex items-center gap-3 text-gray-600">
            {/* <FiMapPin className="text-xl" /> */}
            <span>{props.event.location}</span>
          </div>

          {/* Price */}
          <div className="mt-3 flex items-center gap-3">
            {/* <FiDollarSign className="text-xl text-gray-600" /> */}

            <span className="font-semibold text-black">
              {props.event.price === 0 ? "Free" : `₹${props.event.price}`}
            </span>
          </div>

          <hr className="my-6" />

          {/* Interested */}
          <p className="text-gray-500">
            {props.event.interestedPeopleCount.toLocaleString()} people interested
          </p>
        </div>
      </div>
    );
  };
}

const getThisWeekEvents = (events) => {
  const today = new Date();

  // Get Monday of the current week
  const day = today.getDay(); // Sunday = 0, Monday = 1
  const diff = day === 0 ? -6 : 1 - day;

  const monday = new Date(today);
  monday.setDate(today.getDate() + diff);
  monday.setHours(0, 0, 0, 0);

  // Get Sunday of the current week
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  return events.filter((event) => {
    const eventDate = new Date(event.dateTime);

    return eventDate >= monday && eventDate <= sunday;
  });
};



function ThisWeekend() {

  const [eventList, setEventList] = useState(events);
  const thisWeekEvents = getThisWeekEvents(events);
  return (
    <>
      <div className="flex-col items-center">
        <h1 className='text-6xl text-center font-semibold my-3'>This Week Events</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {thisWeekEvents.map((event) => (
            <ThisWeekEventCard
              event={event}
              key={event.id}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default ThisWeekend