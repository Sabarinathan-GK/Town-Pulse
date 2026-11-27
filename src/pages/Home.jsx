
import React, { useEffect, useState } from "react";
import FeatureEvents from "./FeatureEvents";
import ThisWeekend from "./ThisWeekend";
import Subscribe from "./Subscribe";
import RecommendationPanel from "../components/RecommendationPanel";
import EventDiscovery from "./EventDiscovery";
import { getEvents } from "../services/eventService";

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await getEvents();

        if (response.success) {
          setEvents(response.events || []);
        } else {
          setError("Unable to load events.");
        }
      } catch (err) {
        console.error("Fetch events error:", err);
        setError(
          err.response?.data?.message || "Failed to load events."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <>
      <EventDiscovery />

      {loading ? (
        <p className="p-5 text-center">Loading events...</p>
      ) : error ? (
        <p className="p-5 text-center text-red-500">{error}</p>
      ) : (
        <>
          <FeatureEvents events={events} />
          <ThisWeekend events={events} />
          <RecommendationPanel events={events} />
        </>
      )}

      <Subscribe />
    </>
  );
}

export default Home;
