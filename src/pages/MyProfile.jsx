
import { useEffect, useState } from "react";
import {
  FiMail,
  FiMapPin,
  FiCalendar,
  FiEdit2,
  FiHeart,
  FiBookmark,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";

import { getMyBookings } from "../services/bookingService";
import EventCard from "./EventCard";

import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { logout } from "../store/authSlice";
import api from "../services/api";
import { getSavedEvents } from "../services/eventService";

const MyProfile = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const isUserLoggedIn = useSelector(
    (state) => state.auth.isUserLoggedIn
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [savedEvents, setSavedEvents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [savedLoading, setSavedLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");
  const [editData, setEditData] = useState({
    fullName: "",
    email: "",
    location: "",
    bio: "",
  });

  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");

  const filteredBookings = bookings.filter((booking) =>
    booking.event?.eventName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  // Redirect if user is not logged in
  useEffect(() => {
    if (!isUserLoggedIn) {
      navigate("/login", { replace: true });
    }
  }, [isUserLoggedIn, navigate]);

  // Fetch user profile
  useEffect(() => {
    if (!isUserLoggedIn) return;

    const fetchProfile = async () => {
      try {
        setLoading(true);
        setProfileError("");

        const response = await api.get("/users/profile");

        const profile = response.data.user || response.data.profile || response.data;

        setUser(profile);

        setEditData({
          fullName: profile.fullName || profile.fullname || "",
          email: profile.email || "",
          location: profile.location || "",
          bio: profile.bio || "",
        });

        localStorage.setItem("user", JSON.stringify(profile));
      } catch (error) {
        console.error("Fetch profile error:", error);

        setProfileError(
          error.response?.data?.message ||
          "Unable to load profile information."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isUserLoggedIn]);

  // Fetch saved events
  useEffect(() => {
    if (!isUserLoggedIn) return;

    const fetchSavedEvents = async () => {
      try {
        setSavedLoading(true);

        const response = await getSavedEvents();

        setSavedEvents(
          response.savedEvents || response.events || []
        );
      } catch (error) {
        console.error("Fetch saved events error:", error);
      } finally {
        setSavedLoading(false);
      }
    };

    fetchSavedEvents();
  }, [isUserLoggedIn]);

  // Logout
  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  // Start editing
  const handleEditStart = () => {
    setProfileError("");
    setProfileSuccess("");
    setIsEditing(true);
  };

  // Handle form changes
  const handleEditChange = (event) => {
    setEditData({
      ...editData,
      [event.target.name]: event.target.value,
    });
  };

  // Update profile
  const handleProfileSave = async (event) => {
    event.preventDefault();

    if (!editData.fullName.trim() || !editData.email.trim()) {
      setProfileError("Name and email are required.");
      return;
    }

    try {
      setProfileError("");
      setProfileSuccess("");

      const response = await api.put("/users/profile", {
        fullName: editData.fullName.trim(),
        email: editData.email.trim(),
        location: editData.location.trim(),
        bio: editData.bio.trim(),
      });

      const updatedUser =
        response.data.user || response.data.profile || response.data;

      setUser(updatedUser);

      setEditData({
        fullName: updatedUser.fullName || updatedUser.fullname || "",
        email: updatedUser.email || "",
        location: updatedUser.location || "",
        bio: updatedUser.bio || "",
      });

      localStorage.setItem("user", JSON.stringify(updatedUser));

      setProfileSuccess("Profile updated successfully.");
      setIsEditing(false);
    } catch (error) {
      console.error("Update profile error:", error);

      setProfileError(
        error.response?.data?.message ||
        "Unable to update profile."
      );
    }
  };

  if (!isUserLoggedIn) {
    return null;
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100">
        <p className="text-gray-500">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-100">
        <p className="text-red-600">
          {profileError || "Unable to load your profile."}
        </p>

        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-purple-600 px-5 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  const profileName = user.fullName || user.fullname || "TownPulse Member";

  const stats = [
    {
      label: "Events Attended",
      value: user.eventsAttended?.length || 0,
      icon: FiCalendar,
    },
    {
      label: "Interested",
      value: user.interestedEvents?.length || 0,
      icon: FiHeart,
    },
    {
      label: "Saved Events",
      value: savedEvents.length,
      icon: FiBookmark,
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-100">

      {/* Profile Header */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">

          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">

            {/* Profile Image */}
            <img
              src={
                user.profileImage ||
                "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300"
              }
              alt={profileName}
              className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-lg"
            />

            {/* User Details */}
            <div className="flex-1 text-center md:text-left">

              <div className="flex flex-col gap-3 md:flex-row md:items-center">

                <h1 className="text-3xl font-bold text-gray-900">
                  {profileName}
                </h1>

                <button
                  type="button"
                  onClick={handleEditStart}
                  className="flex items-center justify-center gap-2 rounded-lg border px-4 py-2 transition hover:bg-gray-50"
                >
                  <FiEdit2 />
                  Edit Profile
                </button>

              </div>

              <div className="mt-3 flex flex-col gap-3 text-gray-500 md:flex-row">

                <div className="flex items-center justify-center gap-2 md:justify-start">
                  <FiMail />
                  <span className="break-all">{user.email}</span>
                </div>

                {user.location && (
                  <div className="flex items-center justify-center gap-2 md:justify-start">
                    <FiMapPin />
                    {user.location}
                  </div>
                )}

              </div>

              {user.bio && (
                <p className="mt-4 max-w-2xl text-gray-600">
                  {user.bio}
                </p>
              )}

              <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500 md:justify-start">
                <FiCalendar />
                Joined{" "}
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })
                  : "Recently"}
              </div>

              {/* Edit Profile Form */}
              {isEditing && (
                <form
                  onSubmit={handleProfileSave}
                  className="mt-6 space-y-4 text-left"
                >
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Full name
                    </label>

                    <input
                      name="fullName"
                      value={editData.fullName}
                      onChange={handleEditChange}
                      required
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Email
                    </label>

                    <input
                      name="email"
                      type="email"
                      value={editData.email}
                      onChange={handleEditChange}
                      required
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Location
                    </label>

                    <input
                      name="location"
                      value={editData.location}
                      onChange={handleEditChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">
                      Bio
                    </label>

                    <textarea
                      name="bio"
                      rows="3"
                      value={editData.bio}
                      onChange={handleEditChange}
                      className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  {profileError && (
                    <p className="text-sm text-red-600">
                      {profileError}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="submit"
                      className="rounded-lg bg-purple-600 px-4 py-2 font-medium text-white hover:bg-purple-700"
                    >
                      Save Changes
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="rounded-lg border px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {profileSuccess && (
                <p className="mt-3 text-sm text-green-600">
                  {profileSuccess}
                </p>
              )}

            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                    <Icon size={24} />
                  </div>

                  <div>
                    <p className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </p>

                    <p className="text-sm text-gray-500">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="mt-10 rounded-2xl border bg-white shadow-sm">

          <div className="overflow-x-auto border-b px-4 sm:px-6">
            <div className="flex min-w-max gap-6 sm:gap-8">

              {[
                { id: "overview", label: "Overview" },
                { id: "events", label: "My Events" },
                { id: "saved", label: "Saved Events" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`border-b-2 py-4 transition ${activeTab === tab.id
                    ? "border-purple-600 text-purple-600"
                    : "border-transparent text-gray-500"
                    }`}
                >
                  {tab.label}
                </button>
              ))}

            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">

            {activeTab === "overview" && (
              <Overview />
            )}

            {activeTab === "events" && (
              <MyEvents />
            )}

            {activeTab === "saved" && (
              <SavedEvents
                events={savedEvents}
                loading={savedLoading}
              />
            )}

          </div>
        </div>

        {/* Account Settings */}
        <div className="mt-8 rounded-2xl border bg-white shadow-sm">
          <div className="p-6">

            <h2 className="text-xl font-semibold text-gray-900">
              Account Settings
            </h2>

            <div className="mt-5 space-y-3">

              <button
                onClick={() => navigate("/profile")}
                className="flex w-full items-center gap-4 rounded-xl p-4 text-left hover:bg-gray-50"
              >
                <FiSettings className="text-gray-500" />

                <div>
                  <p className="font-medium">Account Settings</p>
                  <p className="text-sm text-gray-500">
                    Manage your account preferences
                  </p>
                </div>
              </button>

              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-4 rounded-xl p-4 text-left text-red-600 hover:bg-red-50"
              >
                <FiLogOut />

                <div>
                  <p className="font-medium">Logout</p>
                  <p className="text-sm text-red-400">
                    Sign out from your account
                  </p>
                </div>
              </button>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// Overview Tab
const Overview = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold">About</h2>

      <p className="mt-3 text-gray-600">
        Welcome to your TownPulse profile. Manage your personal
        information and keep track of the events you save.
      </p>
    </div>
  );
};

// My Events Tab

const MyEvents = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch booked events
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await getMyBookings();
        setBookings(response.bookings || []);
      } catch (error) {
        console.error("Fetch bookings error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // Search booked events
  const filteredBookings = bookings.filter((booking) =>
    booking.event?.eventName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <p className="py-10 text-center">Loading your events...</p>;
  }

  return (
    <div className="py-6">

      {/* Search */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search your booked events..."
        className="mb-6 w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-purple-500"
      />

      {/* Booked Events */}
      {filteredBookings.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          {filteredBookings.map((booking) => (
            <div key={booking._id} className="space-y-3">

              <EventCard eventIp={booking.event} />

              {/* Booking Information */}
              <div className="rounded-xl border bg-white p-4">

                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">
                    Tickets Booked
                  </span>
                  <span className="font-semibold">
                    {booking.ticketQuantity}
                  </span>
                </div>

                <div className="mt-2 flex justify-between">
                  <span className="text-sm text-gray-500">
                    Total Amount
                  </span>
                  <span className="font-semibold">
                    ₹{booking.totalAmount}
                  </span>
                </div>

                <div className="mt-2 flex justify-between">
                  <span className="text-sm text-gray-500">
                    Booking Status
                  </span>
                  <span className="font-semibold">
                    {booking.bookingStatus}
                  </span>
                </div>

                <button
                  onClick={() =>
                    navigate(`/booking/${booking._id}`)
                  }
                  className="mt-4 w-full rounded-lg bg-purple-600 py-2 font-medium text-white hover:bg-purple-700"
                >
                  View Booking
                </button>

              </div>
            </div>
          ))}

        </div>
      ) : (
        <div className="py-10 text-center">
          <FiCalendar
            size={40}
            className="mx-auto text-gray-400"
          />

          <h3 className="mt-4 text-lg font-semibold">
            {search ? "No matching events found" : "No events booked yet"}
          </h3>

          <p className="mt-2 text-gray-500">
            {search
              ? "Try searching with another event name."
              : "Events you book will appear here."}
          </p>
        </div>
      )}

    </div>
  );
};


// Saved Events Tab
const SavedEvents = ({ events, loading }) => {
  const navigate = useNavigate();

  if (loading) {
    return (
      <p className="py-10 text-center text-gray-500">
        Loading saved events...
      </p>
    );
  }

  if (events.length === 0) {
    return (
      <div className="py-10 text-center">
        <FiBookmark size={40} className="mx-auto text-gray-400" />

        <h3 className="mt-4 text-lg font-semibold">
          No saved events
        </h3>

        <p className="mt-2 text-gray-500">
          Save interesting events to find them later.
        </p>

        <button
          onClick={() => navigate("/browse")}
          className="mt-5 rounded-lg bg-purple-600 px-5 py-2 text-white hover:bg-purple-700"
        >
          Explore Events
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-5 text-xl font-semibold">
        Your Saved Events ({events.length})
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {events.map((event) => (
          <button
            key={event._id}
            onClick={() => navigate(`/event/${event._id}`)}
            className="rounded-xl border p-4 text-left transition hover:border-purple-400 hover:bg-purple-50"
          >
            <h3 className="font-semibold text-gray-900">
              {event.eventName}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {event.category} · {event.location}
            </p>

            <p className="mt-2 text-sm font-medium text-purple-600">
              {Number(event.price) === 0
                ? "Free"
                : `₹${event.price}`}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MyProfile;
