import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { Plus, Search, Filter, Eye, EyeOff, Edit, Trash } from "lucide-react";
import AnnouncementForm from "../components/reusables/AnnouncementForm";
import AdminLayout from "../components/AdminLayout";

export default function AdminAnnouncements() {
  const { token } = useSelector((state) => state.auth);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  // 🔎 filters
  const [search, setSearch] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState("all");

  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/announcements`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAnnouncements(res.data.announcements || []);
    } catch (err) {
      console.error("❌ Error fetching announcements:", err);
      setAnnouncements([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this announcement?")) return;
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/api/announcements/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAnnouncements((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      console.error("❌ Delete failed:", err);
    }
  };

  // 🔎 Apply filters
  const filteredAnnouncements = announcements.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.message.toLowerCase().includes(search.toLowerCase());
    const matchesVisibility =
      visibilityFilter === "all" || a.visibility === visibilityFilter;
    return matchesSearch && matchesVisibility;
  });

  return (
    <AdminLayout>
      <div className="p-6 md:p-10 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen transition-all">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-800 mb-4 sm:mb-0">
            📢 Announcements
          </h1>
          <button
            onClick={() => {
              setEditing(null);
              setIsFormOpen(true);
            }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl shadow-md transition"
          >
            <Plus size={18} /> New Announcement
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex items-center w-full sm:w-1/2 bg-white shadow-sm border border-gray-200 rounded-xl px-3">
            <Search className="text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search announcements..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-2 py-2 bg-transparent outline-none text-gray-700"
            />
          </div>

          <div className="flex items-center bg-white border border-gray-200 shadow-sm rounded-xl px-3 w-full sm:w-1/3">
            <Filter className="text-gray-400" size={18} />
            <select
              value={visibilityFilter}
              onChange={(e) => setVisibilityFilter(e.target.value)}
              className="w-full bg-transparent px-2 py-2 outline-none text-gray-700"
            >
              <option value="all">All</option>
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </div>
        </div>

        {/* Announcements List */}
        {loading ? (
          <p className="text-gray-600 animate-pulse">Loading announcements...</p>
        ) : filteredAnnouncements.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-xl p-10 text-center text-gray-500 shadow-sm">
            No announcements found.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAnnouncements.map((a) => (
              <div
                key={a._id}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-gray-800 truncate">
                      {a.title}
                    </h3>
                    <span
                      className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        a.visibility === "public"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {a.visibility === "public" ? (
                        <Eye size={14} />
                      ) : (
                        <EyeOff size={14} />
                      )}
                      {a.visibility}
                    </span>
                  </div>
                  <p className="text-gray-700 text-sm mb-3 line-clamp-3">
                    {a.message}
                  </p>
                  {a.expiresAt && (
                    <p className="text-xs text-gray-500">
                      Expires: {new Date(a.expiresAt).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => {
                      setEditing(a);
                      setIsFormOpen(true);
                    }}
                    className="flex items-center gap-1 bg-yellow-500 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-yellow-600 transition"
                  >
                    <Edit size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(a._id)}
                    className="flex items-center gap-1 bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-red-700 transition"
                  >
                    <Trash size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal Form */}
        {isFormOpen && (
          <AnnouncementForm
            announcement={editing}
            onClose={() => setIsFormOpen(false)}
            onSuccess={fetchAnnouncements}
          />
        )}
      </div>
    </AdminLayout>
  );
}
