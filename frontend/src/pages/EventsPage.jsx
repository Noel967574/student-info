// src/pages/EventsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/reusables/Header";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [archiveMode, setArchiveMode] = useState(false);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEvent, setSelectedEvent] = useState(null); // For modal

  const fetchEvents = async (archived = false) => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(
        `http://localhost:5000/api/events/get-event?archive=${archived}`
      );
      setEvents(response.data.events);
      setFilteredEvents(response.data.events);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents(archiveMode);
  }, [archiveMode]);

  // 🔍 Safe Search Filtering
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredEvents(events);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredEvents(
        events.filter((event) => {
          const title = event.title?.toLowerCase() || "";
          const description = event.description?.toLowerCase() || "";
          const location = event.location?.toLowerCase() || "";
          return (
            title.includes(query) ||
            description.includes(query) ||
            location.includes(query)
          );
        })
      );
    }
  }, [searchQuery, events]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      <div className="pt-24 px-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          {archiveMode ? "📂 Archived Events" : "📅 Upcoming Events"}
        </h1>

        {/* Toggle + Search */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setArchiveMode(false)}
            className={`px-4 py-2 rounded-lg shadow transition ${
              !archiveMode
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            Active Events
          </button>
          <button
            onClick={() => setArchiveMode(true)}
            className={`px-4 py-2 rounded-lg shadow transition ${
              archiveMode
                ? "bg-blue-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            Archived Events
          </button>

          {/* 🔍 Search */}
          <input
            type="text"
            placeholder="Search by title, description, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Status */}
        {loading && <p className="text-gray-500">Loading events...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!loading && !error && filteredEvents.length === 0 && (
          <p className="text-gray-600">No events found.</p>
        )}

        {/* Table */}
        {!loading && !error && filteredEvents.length > 0 && (
          <div className="overflow-x-auto bg-white shadow-lg rounded-xl">
            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-3 border text-left text-gray-700">Title</th>
                  <th className="px-4 py-3 border text-left text-gray-700">Description</th>
                  <th className="px-4 py-3 border text-left text-gray-700">Start</th>
                  <th className="px-4 py-3 border text-left text-gray-700">End</th>
                  <th className="px-4 py-3 border text-left text-gray-700">Location</th>
                  <th className="px-4 py-3 border text-left text-gray-700">Created By</th>
                  <th className="px-4 py-3 border text-center text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((event, index) => (
                  <tr
                    key={event._id}
                    className={`transition hover:bg-blue-50 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-4 py-3 border font-semibold text-gray-800">
                      {event.title}
                    </td>
                    <td className="px-4 py-3 border text-gray-600">
                      {event.description}
                    </td>
                    <td className="px-4 py-3 border text-gray-500">
                      {new Date(event.startDate).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 border text-gray-500">
                      {new Date(event.endDate).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 border text-gray-700">{event.location}</td>
                    <td className="px-4 py-3 border text-sm text-gray-500">
                      {event.author?.name} ({event.author?.email})
                    </td>
                    <td className="px-4 py-3 border text-center">
                      <button
                        onClick={() => setSelectedEvent(event)}
                        className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 📌 Modal for Details */}
      {selectedEvent && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
            <h2 className="text-2xl font-bold mb-4">{selectedEvent.title}</h2>
            <p className="mb-2 text-gray-700">{selectedEvent.description}</p>
            <p className="text-sm text-gray-600">
              <strong>Start:</strong>{" "}
              {new Date(selectedEvent.startDate).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">
              <strong>End:</strong>{" "}
              {new Date(selectedEvent.endDate).toLocaleString()}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Location:</strong> {selectedEvent.location || "N/A"}
            </p>
            <p className="text-sm text-gray-600 mt-2">
              <strong>Created By:</strong> {selectedEvent.author?.name} (
              {selectedEvent.author?.email})
            </p>

            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setSelectedEvent(null)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
