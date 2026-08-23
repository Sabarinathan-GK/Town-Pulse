import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FiArrowLeft,
  FiCalendar,
  FiMapPin,
  FiClock,
  FiDollarSign,
  FiHeart,
  FiShare2,
  FiSave
} from "react-icons/fi";

import { events } from "../assets/Eventdetails";

function EventDetails() {

  const { id } = useParams();
  const navigate = useNavigate();
  const isUserLoggedIn = useSelector((state) => state.auth.isUserLoggedIn);

  useEffect(() => {
    if (!isUserLoggedIn) {
      navigate("/login", { replace: true });
    }
  }, [isUserLoggedIn, navigate]);

  if (!isUserLoggedIn) {
    return null;
  }

  // Find event using URL id
  const event = events.find(
    (event) => event.id === Number(id)
  );

  // Event not found
  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">

        <h1 className="text-3xl font-bold">
          Event Not Found
        </h1>

        <button
          onClick={() => navigate("/")}
          className="mt-5 px-6 py-3 bg-purple-600
                     text-white rounded-xl"
        >
          Go Back
        </button>

      </div>
    );
  }


  const eventDate = new Date(event.dateTime);

  const formattedDate = eventDate.toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    }
  );

  const formattedTime = eventDate.toLocaleTimeString(
    "en-US",
    {
      hour: "numeric",
      minute: "2-digit"
    }
  );


  return (
    <div className="min-h-screen bg-zinc-100">

      {/* ================= HEADER ================= */}

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2
                     text-gray-600 hover:text-gray-900"
        >
          <FiArrowLeft />
          Back to Events
        </button>

      </div>


      {/* ================= HERO IMAGE ================= */}

      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        <div className="relative overflow-hidden rounded-3xl">

          <img
            src={event.bannerImage}
            alt={event.eventName}
            className="h-64 w-full object-cover sm:h-[450px]"
          />

          {/* Category */}
          <div className="absolute top-6 left-6">

            <span className="bg-purple-100
                             text-purple-700
                             px-5 py-2
                             rounded-full
                             font-medium">
              {event.category}
            </span>

          </div>

        </div>

      </div>


      {/* ================= MAIN CONTENT ================= */}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">


          {/* LEFT SIDE */}

          <div className="lg:col-span-2">

            {/* Title */}

            <div className="flex flex-col items-start justify-between gap-5 sm:flex-row">

              <div>

                <h1 className="break-words text-3xl font-bold text-gray-900 sm:text-5xl">
                  {event.eventName}
                </h1>

                <p className="mt-4 text-gray-500">
                  Organized by{" "}
                  <span className="font-semibold text-gray-700">
                    {event.organizedBy}
                  </span>
                </p>

              </div>


              <div className="flex gap-3 self-end sm:self-start">

                <button
                  className="p-4 rounded-full bg-white
                             border hover:bg-gray-50"
                >
                  <FiHeart size={22} />
                </button>

                <button
                  className="p-4 rounded-full bg-white
                             border hover:bg-gray-50"
                >
                  <FiShare2 size={22} />
                </button>

                <button
                  className="p-4 rounded-full bg-white
                             border hover:bg-gray-50"
                >
                  <FiSave size={22} />
                </button>

              </div>

            </div>


            {/* Event Information */}

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Date */}

              <div className="bg-white rounded-2xl p-6 border">

                <div className="flex gap-4">

                  <div className="p-3 rounded-xl bg-purple-100
                                  text-purple-600">
                    <FiCalendar size={24} />
                  </div>

                  <div className="min-w-0">

                    <p className="text-sm text-gray-500">
                      Date
                    </p>

                    <p className="mt-1 break-words font-semibold">
                      {formattedDate}
                    </p>

                  </div>

                </div>

              </div>


              {/* Time */}

              <div className="bg-white rounded-2xl p-6 border">

                <div className="flex gap-4">

                  <div className="p-3 rounded-xl bg-purple-100
                                  text-purple-600">
                    <FiClock size={24} />
                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Time
                    </p>

                    <p className="mt-1 font-semibold">
                      {formattedTime}
                    </p>

                  </div>

                </div>

              </div>


              {/* Location */}

              <div className="bg-white rounded-2xl p-6 border">

                <div className="flex gap-4">

                  <div className="p-3 rounded-xl bg-purple-100
                                  text-purple-600">
                    <FiMapPin size={24} />
                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Location
                    </p>

                    <p className="mt-1 font-semibold">
                      {event.location}
                    </p>

                  </div>

                </div>

              </div>


              {/* Price */}

              <div className="bg-white rounded-2xl p-6 border">

                <div className="flex gap-4">

                  <div className="p-3 rounded-xl bg-purple-100
                                  text-purple-600">
                    <FiDollarSign size={24} />
                  </div>

                  <div>

                    <p className="text-sm text-gray-500">
                      Price
                    </p>

                    <p className="mt-1 font-semibold">
                      {event.price === 0
                        ? "Free"
                        : `₹${event.price}`}
                    </p>

                  </div>

                </div>

              </div>

            </div>


            {/* About Event */}

            <div className="mt-10">

              <h2 className="text-3xl font-bold">
                About this event
              </h2>

              <p className="mt-5 text-gray-600 leading-8">
                {event.description}
              </p>

            </div>


            {/* Tags */}

            <div className="mt-8">

              <h2 className="text-xl font-semibold">
                Event Tags
              </h2>

              <div className="flex flex-wrap gap-3 mt-4">

                {event.eventTags.map((tag) => (

                  <span
                    key={tag}
                    className="px-4 py-2 rounded-full
                               bg-purple-100
                               text-purple-600"
                  >
                    {tag}
                  </span>

                ))}

              </div>

            </div>


            {/* Interested */}

            <div className="mt-8 text-gray-500">

              <span className="font-semibold text-gray-800">
                {event.interestedPeopleCount.toLocaleString()}
              </span>{" "}
              people are interested in this event

            </div>

          </div>


          {/* ================= RIGHT SIDE ================= */}

          <div>

            <div className="sticky top-6 bg-white rounded-3xl
                            border shadow-sm p-7">

              <h2 className="text-2xl font-bold">
                Get your ticket
              </h2>

              <div className="mt-6 flex justify-between">

                <span className="text-gray-500">
                  Ticket Price
                </span>

                <span className="text-xl font-bold">
                  {event.price === 0
                    ? "Free"
                    : `₹${event.price}`}
                </span>

              </div>


              <button
                className="w-full mt-7 py-4 rounded-xl
                           bg-purple-600
                           hover:bg-purple-700
                           text-white
                           font-semibold
                           text-lg
                           transition"
              >
                Get Tickets
              </button>


              <p className="text-center text-sm
                            text-gray-500 mt-4">
                Secure your spot before tickets sell out
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EventDetails;