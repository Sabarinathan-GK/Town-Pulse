
import api from "./api";

// Get all events with optional filters and pagination
export const getEvents = async (params = {}) => {
  const response = await api.get("/events", { params });
  return response.data;
};

// Get Admin Dashboard Statistics
export const getDashboardStats = async () => {
  const response = await api.get("/events/admin/stats");
  return response.data;
};

// Get a single event by ID
export const getEventById = async (eventId) => {
  const response = await api.get(`/events/${eventId}`);
  return response.data;
};

// Create a new event (Admin only)
export const createEvent = async (eventData) => {
  const response = await api.post("/events", eventData);
  return response.data;
};

// Update an existing event (Admin only)
export const updateEvent = async (eventId, eventData) => {
  const response = await api.put(`/events/${eventId}`, eventData);
  return response.data;
};

// Delete an event (Admin only)
export const deleteEvent = async (eventId) => {
  const response = await api.delete(`/events/${eventId}`);
  return response.data;
};

// Get saved events for the logged-in user
export const getSavedEvents = async () => {
  const response = await api.get("/users/saved-events");
  return response.data;
};
