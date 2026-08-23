import React from "react";
import { FiBookmark, FiSearch } from "react-icons/fi";
import { events } from "../../assets/Eventdetails";
import EventCard from "../EventCard";

function MyEvents() {

  // Get only saved events
  const MyEvents = events.filter(
    (event) => event.saved === true
  );

  return (
    <div className="min-h-screen bg-zinc-100">

      {/* Header */}
      <div className="bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">

          <div className="flex items-center gap-4">

            <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
              <FiBookmark size={28} />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-gray-900">
                Saved Events
              </h1>

              <p className="mt-2 text-gray-500">
                Events you've saved for later
              </p>
            </div>

          </div>

        </div>
      </div>


      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">

        {/* Search / Filter Header */}
        <div className="bg-white border rounded-2xl p-5 mb-8">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                My Saved Events
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {MyEvents.length} events saved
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
                placeholder="Search saved events..."
                className="border rounded-xl pl-10 pr-4 py-3 w-full md:w-80 outline-none focus:ring-2 focus:ring-purple-500"
              />

            </div>

          </div>

        </div>


        {/* Events */}
        {MyEvents.length > 0 ? (

          <div className="grid grid-cols-1 gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">

            {MyEvents.map((event) => (
              <EventCard
                key={event.id}
                eventIp={event}
              />
            ))}

          </div>

        ) : (

          <EmptyMyEvents />

        )}

      </div>

    </div>
  );
}


function EmptyMyEvents() {

  return (
    <div className="bg-white border rounded-2xl py-20 text-center">

      <div className="flex justify-center">

        <div className="p-5 rounded-full bg-purple-100 text-purple-600">
          <FiBookmark size={40} />
        </div>

      </div>

      <h2 className="mt-6 text-2xl font-semibold text-gray-900">
        No saved events
      </h2>

      <p className="mt-2 text-gray-500 max-w-md mx-auto">
        You haven't saved any events yet. Explore events and
        bookmark the ones you'd like to attend later.
      </p>

      <button
        className="mt-6 px-6 py-3 rounded-xl bg-purple-600 text-white font-medium hover:bg-purple-700 transition"
      >
        Explore Events
      </button>

    </div>
  );
}


export default MyEvents;