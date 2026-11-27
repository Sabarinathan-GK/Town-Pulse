
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEvent } from "../../services/eventService";

const CreateEvent = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    eventName: "",
    description: "",
    category: "",
    dateTime: "",
    location: "",
    price: 0,
    priceCategory: "Free",
    bannerImage: "",
    coverImage: "",
    eventTags: "",
    organizedBy: "",
    featured: false,
    recommended: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const eventData = {
        ...formData,
        price:
          formData.priceCategory === "Free"
            ? 0
            : Number(formData.price),
        eventTags: formData.eventTags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      };

      await createEvent(eventData);

      navigate("/admin/events");
    } catch (err) {
      console.error("Create event error:", err);
      setError(
        err.response?.data?.message || "Unable to create event."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-8">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Create Event
          </h1>
          <p className="mt-2 text-gray-500">
            Add a new event to TownPulse.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-xl bg-white p-6 shadow-sm"
        >
          {error && (
            <p className="rounded-lg bg-red-50 p-4 text-red-600">
              {error}
            </p>
          )}

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Event Name
            </label>
            <input
              type="text"
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 p-3"
              placeholder="Enter event name"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full rounded-lg border border-gray-300 p-3"
              placeholder="Describe the event"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Category
              </label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3"
                placeholder="e.g. Music, Sports, Technology"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Date and Time
              </label>
              <input
                type="datetime-local"
                name="dateTime"
                value={formData.dateTime}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3"
                placeholder="Enter event location"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Organized By
              </label>
              <input
                type="text"
                name="organizedBy"
                value={formData.organizedBy}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3"
                placeholder="Organizer name"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Price Category
              </label>
              <select
                name="priceCategory"
                value={formData.priceCategory}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3"
              >
                <option value="Free">Free</option>
                <option value="Paid">Paid</option>
              </select>
            </div>

            {formData.priceCategory === "Paid" && (
              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Ticket Price
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  required
                  className="w-full rounded-lg border border-gray-300 p-3"
                  placeholder="Enter ticket price"
                />
              </div>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Banner Image URL
            </label>
            <input
              type="url"
              name="bannerImage"
              value={formData.bannerImage}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3"
              placeholder="https://example.com/banner.jpg"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Cover Image URL
            </label>
            <input
              type="url"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3"
              placeholder="https://example.com/cover.jpg"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Event Tags
            </label>
            <input
              type="text"
              name="eventTags"
              value={formData.eventTags}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3"
              placeholder="music, live, entertainment"
            />
            <p className="mt-1 text-sm text-gray-500">
              Separate tags with commas.
            </p>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
              />
              Featured Event
            </label>

            <label className="flex items-center gap-2 text-gray-700">
              <input
                type="checkbox"
                name="recommended"
                checked={formData.recommended}
                onChange={handleChange}
              />
              Recommended Event
            </label>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Event"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/dashboard")}
              className="rounded-lg bg-gray-200 px-6 py-3 font-medium text-gray-700 hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;
