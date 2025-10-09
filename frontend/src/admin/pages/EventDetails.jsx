// src/admin/pages/EventDetails.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";
import AdminLayout from "../components/AdminLayout";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch event details
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/events/${id}`
        );
        setEvent(res.data.event);
      } catch (err) {
        console.error("❌ Failed to load event:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  // Archive event
  const handleArchive = async () => {
    if (!window.confirm("Archive this event?")) return;
    try {
      await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/api/events/${id}/archive`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/admin/events");
    } catch (err) {
      console.error("❌ Failed to archive event:", err);
      alert("Failed to archive event");
    }
  };

  // Delete event
  const handleDelete = async () => {
    if (!window.confirm("Delete this event permanently?")) return;
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/api/events/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/admin/events");
    } catch (err) {
      console.error("❌ Failed to delete event:", err);
      alert("Failed to delete event");
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="p-6 text-center text-lg text-gray-600">
          Loading event...
        </div>
      </AdminLayout>
    );
  }

  if (!event) {
    return (
      <AdminLayout>
        <div className="p-6 text-center text-red-600">Event not found</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="relative min-h-screen bg-gray-900">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1515165562835-c4c1b0b1eaa4?auto=format&fit=crop&w=2000&q=80"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex justify-center items-start pt-20 px-4 sm:px-6">
          <div className="max-w-3xl w-full bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 text-white">
            <h1 className="text-4xl font-extrabold mb-4">{event.title}</h1>
            <p className="text-gray-200 mb-6">{event.description}</p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <span className="font-semibold">Type:</span> {event.type || "N/A"}
              </div>
              <div>
                <span className="font-semibold">Start:</span>{" "}
                {event.startDate
                  ? new Date(event.startDate).toLocaleString()
                  : "N/A"}
              </div>
              <div>
                <span className="font-semibold">End:</span>{" "}
                {event.endDate ? new Date(event.endDate).toLocaleString() : "N/A"}
              </div>
              {event.location && (
                <div>
                  <span className="font-semibold">Location:</span>{" "}
                  {event.location}
                </div>
              )}
              <div>
                <span className="font-semibold">Recurrence:</span>{" "}
                {event.recurrence || "N/A"}
              </div>
              <div>
                <span className="font-semibold">Visibility:</span>{" "}
                {event.visibility || "N/A"}
              </div>
              <div>
                <span className="font-semibold">Reminder:</span>{" "}
                {event.reminderPolicy || "N/A"}
              </div>
              <div>
                <span className="font-semibold">Created by:</span>{" "}
                {event.author?.name || "Unknown"}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap gap-4">
              
             
              <button
                onClick={handleDelete}
                className="px-6 py-3 rounded-xl bg-red-600 text-white hover:bg-red-700 font-semibold shadow-md transition"
              >
                Delete
              </button>
              <button
                onClick={() => navigate("/admin/events")}
                className="px-6 py-3 rounded-xl bg-white text-black hover:bg-gray-200 font-semibold shadow-md transition"
              >
                Back to Events
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
