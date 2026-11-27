
import { useEffect, useState } from "react";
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
  FiSave,
} from "react-icons/fi";

import { getEventById } from "../services/eventService";
import api from "../services/api";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isUserLoggedIn = useSelector(
    (state) => state.auth.isUserLoggedIn
  );

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  // Check authentication
  useEffect(() => {
    if (!isUserLoggedIn) {
      navigate("/login", { replace: true });
    }
  }, [isUserLoggedIn, navigate]);

  // Fetch event details
  useEffect(() => {
    if (!isUserLoggedIn || !id) return;

    const fetchEventDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getEventById(id);

        setEvent(response.event || response);
      } catch (error) {
        console.error("Event details error:", error);

        setError(
          error.response?.data?.message ||
          "Unable to load event details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, [id, isUserLoggedIn]);

  // Check whether event is already saved
  useEffect(() => {
    if (!isUserLoggedIn || !id) return;

    const checkSavedEvent = async () => {
      try {
        const response = await api.get("/users/saved-events");

        const savedEvents = response.data.savedEvents || [];

        const alreadySaved = savedEvents.some((savedEvent) => {
          const savedEventId =
            savedEvent._id || savedEvent;

          return String(savedEventId) === String(id);
        });

        setIsSaved(alreadySaved);
      } catch (error) {
        console.error("Check saved event error:", error);
      }
    };

    checkSavedEvent();
  }, [id, isUserLoggedIn]);

  // Save or remove saved event
  const handleSaveEvent = async () => {
    try {
      setSaving(true);
      setSaveError("");

      if (isSaved) {
        await api.delete(`/users/saved-events/${id}`);
        setIsSaved(false);
      } else {
        await api.post(`/users/saved-events/${id}`);
        setIsSaved(true);
      }
    } catch (error) {
      console.error("Save event error:", error);

      setSaveError(
        error.response?.data?.message ||
        "Unable to update saved event."
      );
    } finally {
      setSaving(false);
    }
  };

  // Authentication check
  if (!isUserLoggedIn) {
    return null;
  }

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-gray-500">
          Loading event details...
        </p>
      </div>
    );
  }

  // Error or event not found
  if (error || !event) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h1 className="text-3xl font-bold">
          {error ? "Unable to Load Event" : "Event Not Found"}
        </h1>

        <p className="mt-3 text-gray-500">
          {error || "The requested event could not be found."}
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-5 rounded-xl bg-purple-600 px-6 py-3 text-white"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Format date and time
  const eventDate = new Date(event.dateTime);

  const formattedDate = eventDate.toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }
  );

  const formattedTime = eventDate.toLocaleTimeString(
    "en-US",
    {
      hour: "numeric",
      minute: "2-digit",
    }
  );

  return (
    <div className="min-h-screen bg-zinc-100">

      {/* Header */}
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <FiArrowLeft />
          Back to Events
        </button>
      </div>

      {/* Hero Image */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src={event.bannerImage}
            alt={event.eventName}
            className="h-64 w-full object-cover sm:h-[450px]"
          />

          <div className="absolute left-6 top-6">
            <span className="rounded-full bg-purple-100 px-5 py-2 font-medium text-purple-700">
              {event.category}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">

          {/* Left Side */}
          <div className="lg:col-span-2">

            {/* Title and Actions */}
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

                {/* Favorite */}
                <button
                  type="button"
                  className="rounded-full border bg-white p-4 hover:bg-gray-50"
                  title="Favorite"
                >
                  <FiHeart size={22} />
                </button>

                {/* Share */}
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: event.eventName,
                        url: window.location.href,
                      }).catch(() => { });
                    } else {
                      navigator.clipboard.writeText(
                        window.location.href
                      );
                    }
                  }}
                  className="rounded-full border bg-white p-4 hover:bg-gray-50"
                  title="Share event"
                >
                  <FiShare2 size={22} />
                </button>

                {/* Save Event */}
                <button
                  type="button"
                  onClick={handleSaveEvent}
                  disabled={saving}
                  title={
                    isSaved
                      ? "Remove from saved events"
                      : "Save event"
                  }
                  className={`flex items-center gap-2 rounded-full border p-4 transition ${isSaved
                      ? "border-purple-600 bg-purple-100 text-purple-700"
                      : "bg-white text-gray-600 hover:bg-gray-50"
                    } ${saving
                      ? "cursor-not-allowed opacity-50"
                      : ""
                    }`}
                >
                  <FiSave size={22} />

                  <span className="text-sm font-medium">
                    {saving
                      ? "Saving..."
                      : isSaved
                        ? "Saved"
                        : "Save"}
                  </span>
                </button>
              </div>
            </div>

            {/* Save Error */}
            {saveError && (
              <p className="mt-3 text-sm text-red-600">
                {saveError}
              </p>
            )}

            {/* Event Information */}
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">

              {/* Date */}
              <div className="rounded-2xl border bg-white p-6">
                <div className="flex gap-4">
                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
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
              <div className="rounded-2xl border bg-white p-6">
                <div className="flex gap-4">
                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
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
              <div className="rounded-2xl border bg-white p-6">
                <div className="flex gap-4">
                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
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
              <div className="rounded-2xl border bg-white p-6">
                <div className="flex gap-4">
                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                    <FiDollarSign size={24} />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Price
                    </p>

                    <p className="mt-1 font-semibold">
                      {Number(event.price) === 0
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

              <p className="mt-5 leading-8 text-gray-600">
                {event.description}
              </p>
            </div>

            {/* Tags */}
            <div className="mt-8">
              <h2 className="text-xl font-semibold">
                Event Tags
              </h2>

              <div className="mt-4 flex flex-wrap gap-3">
                {(event.eventTags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-purple-100 px-4 py-2 text-purple-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Interested */}
            <div className="mt-8 text-gray-500">
              <span className="font-semibold text-gray-800">
                {(event.interestedPeopleCount || 0).toLocaleString()}
              </span>{" "}
              people are interested in this event
            </div>

          </div>

          {/* Right Side */}
          <div>
            <div className="sticky top-6 rounded-3xl border bg-white p-7 shadow-sm">

              <h2 className="text-2xl font-bold">
                Get your ticket
              </h2>

              <div className="mt-6 flex justify-between">
                <span className="text-gray-500">
                  Ticket Price
                </span>

                <span className="text-xl font-bold">
                  {Number(event.price) === 0
                    ? "Free"
                    : `₹${event.price}`}
                </span>
              </div>


              <button
                type="button"
                onClick={() => navigate(`/event/${id}/book`)}
                className="mt-7 w-full rounded-xl bg-purple-600 py-4 text-lg font-semibold text-white transition hover:bg-purple-700"
              >
                Get Tickets
              </button>


              <p className="mt-4 text-center text-sm text-gray-500">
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
