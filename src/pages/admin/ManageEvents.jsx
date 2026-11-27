
import { useEffect, useState } from "react";
import { getEvents, deleteEvent } from "../../services/eventService";
import { useNavigate } from "react-router-dom";

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getEvents({
        search,
        limit: 50,
      });

      setEvents(response.events || []);
    } catch (err) {
      console.error("Fetch events error:", err);
      setError("Unable to load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [search]);

  const handleDelete = async (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    try {
      await deleteEvent(eventId);
      setEvents((previousEvents) =>
        previousEvents.filter((event) => event._id !== eventId)
      );
    } catch (err) {
      console.error("Delete event error:", err);
      setError("Unable to delete the event.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Events
          </h1>
          <p className="mt-2 text-gray-500">
            View, search, and manage all TownPulse events.
          </p>
        </div>

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 sm:max-w-md"
          />
        </div>

        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-4 text-red-600">
            {error}
          </p>
        )}

        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-gray-100 text-sm text-gray-600">
              <tr>
                <th className="p-4">Event Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Date</th>
                <th className="p-4">Location</th>
                <th className="p-4">Price</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">
                    Loading events...
                  </td>
                </tr>
              ) : events.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-gray-500">
                    No events found.
                  </td>
                </tr>
              ) : (
                events.map((event) => (
                  <tr key={event._id} className="border-t border-gray-100">
                    <td className="p-4 font-medium text-gray-800">
                      {event.eventName}
                    </td>

                    <td className="p-4 text-gray-600">
                      {event.category}
                    </td>

                    <td className="p-4 text-gray-600">
                      {new Date(event.dateTime).toLocaleDateString()}
                    </td>

                    <td className="p-4 text-gray-600">
                      {event.location}
                    </td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${event.priceCategory === "Free"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                          }`}
                      >
                        {event.priceCategory}
                      </span>
                    </td>

                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          navigate(`/admin/events/${event._id}/edit`)
                        }
                        className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(event._id)}
                        className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default ManageEvents;
