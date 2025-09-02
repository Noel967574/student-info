import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import AdminLayout from "../components/AdminLayout";

export default function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/events/get-single-event/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setEvent(res.data.event || res.data);
        setError("");
      } catch (e) {
        console.error("Fetch event error:", e.response?.data || e.message);
        setError(e.response?.data?.message || "Failed to load event");
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id, token]);

  if (loading)
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-[70vh] text-gray-500">
          Loading event...
        </div>
      </AdminLayout>
    );

  if (error)
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-[70vh] text-red-500">
          {error}
        </div>
      </AdminLayout>
    );

  if (!event) return null;

  return (
    <AdminLayout>
      <div className="min-h-screen w-full p-4 md:p-8 flex justify-center items-start bg-gray-100">
        <div className="relative w-full max-w-3xl p-6 md:p-8 rounded-2xl shadow-2xl bg-white/20 backdrop-blur-lg border border-white/30">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
          >
            ← Back
          </button>

          <h1 className="text-2xl md:text-3xl font-bold mb-4 text-white">
            {event.title}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white mb-6">
            <div>
              <p>
                <strong>Type:</strong> {event.type}
              </p>
              <p>
                <strong>Start:</strong>{" "}
                {new Date(event.startDate).toLocaleString()}
              </p>
              <p>
                <strong>End:</strong>{" "}
                {new Date(event.endDate || event.startDate).toLocaleString()}
              </p>
            </div>
            <div>
              {event.location && (
                <p>
                  <strong>Location:</strong> {event.location}
                </p>
              )}
              <p>
                <strong>Author:</strong> {event.author?.name || "N/A"}
              </p>
            </div>
          </div>

          <div className="text-white whitespace-pre-line leading-relaxed">
            {event.description || "No description provided."}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
