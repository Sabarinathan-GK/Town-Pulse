import React, { useState } from "react";
import {
  FiUser,
  FiMail,
  FiMapPin,
  FiCalendar,
  FiEdit2,
  FiHeart,
  FiBookmark,
  FiSettings,
  FiLogOut,
} from "react-icons/fi";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("overview");

  const user = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    location: "Chennai, India",
    joinedDate: "January 2025",
    bio: "Event enthusiast who loves discovering music, technology, food and outdoor experiences.",
    profileImage:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300",
  };

  const stats = [
    {
      label: "Events Attended",
      value: 24,
      icon: FiCalendar,
    },
    {
      label: "Interested",
      value: 18,
      icon: FiHeart,
    },
    {
      label: "Saved Events",
      value: 12,
      icon: FiBookmark,
    },
  ];

  const isUserLoggedIn = useSelector(
    (state) => state.auth.isUserLoggedIn
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLogout() {
    dispatch(logout());
    navigate("/");
}

  return (
    <div className="min-h-screen bg-zinc-100">

      {/* Profile Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-10">

          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">

            {/* Profile Image */}
            <img
              src={user.profileImage}
              alt={user.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
            />

            {/* User Details */}
            <div className="flex-1 text-center md:text-left">

              <div className="flex flex-col md:flex-row md:items-center gap-3">

                <h1 className="text-3xl font-bold text-gray-900">
                  {user.name}
                </h1>

                <button className="flex items-center justify-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition">
                  <FiEdit2 />
                  Edit Profile
                </button>

              </div>

              <div className="mt-3 flex flex-col md:flex-row gap-3 text-gray-500">

                <div className="flex items-center justify-center md:justify-start gap-2">
                  <FiMail />
                  {user.email}
                </div>

                <div className="flex items-center justify-center md:justify-start gap-2">
                  <FiMapPin />
                  {user.location}
                </div>

              </div>

              <p className="mt-4 text-gray-600 max-w-2xl">
                {user.bio}
              </p>

              <div className="flex items-center justify-center md:justify-start gap-2 mt-4 text-sm text-gray-500">
                <FiCalendar />
                Joined {user.joinedDate}
              </div>

            </div>

          </div>

        </div>
      </div>


      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {stats.map((stat) => {

            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 border shadow-sm"
              >

                <div className="flex items-center gap-4">

                  <div className="p-3 rounded-xl bg-purple-100 text-purple-600">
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
        <div className="mt-10 bg-white rounded-2xl border shadow-sm">

          <div className="border-b px-6">

            <div className="flex gap-8">

              <button
                onClick={() => setActiveTab("overview")}
                className={`py-4 border-b-2 transition ${
                  activeTab === "overview"
                    ? "border-purple-600 text-purple-600"
                    : "border-transparent text-gray-500"
                }`}
              >
                Overview
              </button>

              <button
                onClick={() => setActiveTab("events")}
                className={`py-4 border-b-2 transition ${
                  activeTab === "events"
                    ? "border-purple-600 text-purple-600"
                    : "border-transparent text-gray-500"
                }`}
              >
                My Events
              </button>

              <button
                onClick={() => setActiveTab("saved")}
                className={`py-4 border-b-2 transition ${
                  activeTab === "saved"
                    ? "border-purple-600 text-purple-600"
                    : "border-transparent text-gray-500"
                }`}
              >
                Saved Events
              </button>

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
              <SavedEvents />
            )}

          </div>

        </div>


        {/* Account Settings */}
        <div className="mt-8 bg-white rounded-2xl border shadow-sm">

          <div className="p-6">

            <h2 className="text-xl font-semibold text-gray-900">
              Account Settings
            </h2>

            <div className="mt-5 space-y-3">

              <button className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 text-left">
                <FiSettings className="text-gray-500" />
                <div>
                  <p className="font-medium">
                    Account Settings
                  </p>
                  <p className="text-sm text-gray-500">
                    Manage your account preferences
                  </p>
                </div>
              </button>

              <button className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-red-50 text-left text-red-600">
                <FiLogOut />
                <div>
                  <p className="font-medium" onClick={handleLogout}>
                    Logout
                  </p>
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


const Overview = () => {
  return (
    <div>

      <h2 className="text-xl font-semibold">
        About
      </h2>

      <p className="mt-3 text-gray-600">
        Welcome to your Event Hub profile. Here you can manage your
        personal information, track events you've attended, and discover
        events that match your interests.
      </p>

      <div className="mt-6">

        <h3 className="font-semibold">
          Favorite Categories
        </h3>

        <div className="flex flex-wrap gap-3 mt-3">

          {[
            "Music",
            "Technology",
            "Sports",
            "Food & Drink",
          ].map((category) => (
            <span
              key={category}
              className="px-4 py-2 rounded-full bg-purple-100 text-purple-600 text-sm"
            >
              {category}
            </span>
          ))}

        </div>

      </div>

    </div>
  );
};


const MyEvents = () => {
  return (
    <div className="text-center py-10">

      <FiCalendar
        size={40}
        className="mx-auto text-gray-400"
      />

      <h3 className="mt-4 text-lg font-semibold">
        No events attended yet
      </h3>

      <p className="mt-2 text-gray-500">
        Events you attend will appear here.
      </p>

    </div>
  );
};


const SavedEvents = () => {
  return (
    <div className="text-center py-10">

      <FiBookmark
        size={40}
        className="mx-auto text-gray-400"
      />

      <h3 className="mt-4 text-lg font-semibold">
        No saved events
      </h3>

      <p className="mt-2 text-gray-500">
        Save interesting events to find them later.
      </p>

    </div>
  );
};


export default Profile;