
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getEventById,
  updateEvent,
} from "../../services/eventService";

const EditEvent = () => {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await getEventById(id);
        const event = response.event || response;

        setFormData({
          eventName: event.eventName || "",
          description: event.description || "",
          category: event.category || "",
          dateTime: event.dateTime
            ? new Date(event.dateTime).toISOString().slice(0, 16)
            : "",
          location: event.location || "",
          price: event.price ?? 0,
          priceCategory: event.priceCategory || "Free",
          bannerImage: event.bannerImage || "",
          coverImage: event.coverImage || "",
          eventTags: (event.eventTags || []).join(", "),
          organizedBy: event.organizedBy || "",
          featured: event.featured || false,
          recommended: event.recommended || false,
        });
      } catch (err) {
        console.error("Fetch event error:", err);
        setError("Unable to load event details.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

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
      setSaving(true);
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

      await updateEvent(id, eventData);

      navigate("/admin/events");
    } catch (err) {
      console.error("Update event error:", err);
      setError(
        err.response?.data?.message || "Unable to update event."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading event details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 sm:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Edit Event
          </h1>
          <p className="mt-2 text-gray-500">
            Update the event information.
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
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-gray-300 p-3"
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
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Category
              </label>
              <input
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3"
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
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Organized By
              </label>
              <input
                name="organizedBy"
                value={formData.organizedBy}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-300 p-3"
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
            />
          </div>

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Event Tags
            </label>
            <input
              name="eventTags"
              value={formData.eventTags}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3"
              placeholder="music, live, entertainment"
            />
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
              />
              Featured Event
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="recommended"
                checked={formData.recommended}
                onChange={handleChange}
              />
              Recommended Event
            </label>
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Update Event"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/admin/events")}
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

export default EditEvent;
