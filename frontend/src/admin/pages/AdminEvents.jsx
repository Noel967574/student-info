import { useState, useEffect, useCallback } from "react";
import { Edit, Eye, Plus, Search } from "lucide-react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AdminLayout from "../components/AdminLayout";
import CreateEventModal from "../components/reusables/CreateEventModal";

export default function AdminEvents() {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const openCreate = () => setIsCreateOpen(true);
  const closeCreate = () => setIsCreateOpen(false);

  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/events/get-event`);
      const data = res.data.events || [];
      setEvents(data);
      setFiltered(data);
      setError("");
    } catch (e) {
      setError(e.response?.data?.message || "Failed to fetch events");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  useEffect(() => {
    if (!search.trim()) setFiltered(events);
    else {
      const s = search.toLowerCase();
      setFiltered(
        events.filter((ev) =>
          [ev.title, ev.description, ev.type, ev.location || ""].join(" ").toLowerCase().includes(s)
        )
      );
    }
  }, [search, events]);

  return (
    <AdminLayout>
      <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Manage Events</h2>

        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="relative w-full md:w-1/2">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            className="flex items-center bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
            onClick={openCreate}
          >
            <Plus className="mr-2" size={20} /> Add New
          </button>
        </div>

        <CreateEventModal isOpen={isCreateOpen} onClose={closeCreate} onCreated={fetchEvents} />

        {loading && <p className="text-center text-gray-500 py-6">Loading...</p>}
        {error && <p className="text-center text-red-500 py-6">{error}</p>}

        {!loading && !error && (
          <div className="overflow-x-auto bg-white rounded-lg shadow-md">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left text-sm font-semibold">Title</th>
                  <th className="p-3 text-left text-sm font-semibold">Type</th>
                  <th className="p-3 text-left text-sm font-semibold">Start</th>
                  <th className="p-3 text-left text-sm font-semibold">End</th>
                  <th className="p-3 text-left text-sm font-semibold">Location</th>
                  <th className="p-3 text-center text-sm font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.length ? (
                  filtered.map((ev) => (
                    <tr key={ev._id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-3">{ev.title}</td>
                      <td className="p-3 capitalize">{ev.type}</td>
                      <td className="p-3">{new Date(ev.startDate).toLocaleString()}</td>
                      <td className="p-3">{new Date(ev.endDate || ev.startDate).toLocaleString()}</td>
                      <td className="p-3">{ev.location || "-"}</td>
                      <td className="p-3">
                        <div className="flex justify-center gap-2 flex-wrap">
                          <button
                            className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                            onClick={() => navigate(`/events/${ev._id}`)}
                            title="View"
                          >
                            <Eye size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="p-4 text-center text-gray-500">
                      No events found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
