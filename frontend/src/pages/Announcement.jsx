// src/pages/UserAnnouncements.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/reusables/Header";

export default function UserAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  // 🔎 filters
  const [search, setSearch] = useState("");
  const [visibilityFilter, setVisibilityFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("latest"); // latest | oldest

  // 📄 pagination
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/announcements/public`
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

  // 🔎 Apply filters + sorting
  const filteredAnnouncements = announcements
    .filter((a) => {
      const matchesSearch =
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.message.toLowerCase().includes(search.toLowerCase());
      const matchesVisibility =
        visibilityFilter === "all" || a.visibility === visibilityFilter;
      return matchesSearch && matchesVisibility;
    })
    .sort((a, b) =>
      sortOrder === "latest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );

  // 📄 Paginated slice
  const startIndex = (page - 1) * pageSize;
  const paginatedAnnouncements = filteredAnnouncements.slice(
    startIndex,
    startIndex + pageSize
  );

  const totalPages = Math.ceil(filteredAnnouncements.length / pageSize);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-24 px-6 max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">📢 Announcements</h1>

        {/* 🔎 Filters + Sort */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search announcements..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1); // reset page when searching
            }}
            className="flex-1 border px-3 py-2 rounded"
          />
          <select
            value={visibilityFilter}
            onChange={(e) => {
              setVisibilityFilter(e.target.value);
              setPage(1);
            }}
            className="border px-3 py-2 rounded"
          >
            <option value="all">All</option>
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>
          <select
            value={sortOrder}
            onChange={(e) => {
              setSortOrder(e.target.value);
              setPage(1);
            }}
            className="border px-3 py-2 rounded"
          >
            <option value="latest">Latest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : filteredAnnouncements.length === 0 ? (
          <p>No announcements available.</p>
        ) : (
          <>
            {/* Announcement list */}
            <ul className="space-y-4">
              <AnimatePresence>
                {paginatedAnnouncements.map((a, i) => (
                  <motion.li
                    key={a._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="border p-4 rounded-lg shadow cursor-pointer hover:bg-gray-50 transition"
                    onClick={() => setSelected(a)}
                  >
                    <h3 className="text-lg font-semibold">{a.title}</h3>
                    <p className="text-gray-700 truncate">{a.message}</p>
                    <p className="text-sm text-gray-500">
                      📅 {new Date(a.createdAt).toLocaleDateString()}
                      {a.author && (
                        <>
                          {" · 👤 "}
                          {a.author.name || a.author.username}
                        </>
                      )}
                    </p>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            {/* Pagination controls */}
            <div className="flex justify-between items-center mt-6">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className={`px-4 py-2 rounded ${
                  page === 1
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                ◀ Prev
              </button>
              <span>
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className={`px-4 py-2 rounded ${
                  page === totalPages
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Next ▶
              </button>
            </div>
          </>
        )}

        {/* Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                className="bg-white w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-lg shadow-lg p-6 relative"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                  onClick={() => setSelected(null)}
                >
                  ✖
                </button>
                <h2 className="text-xl font-bold mb-2">{selected.title}</h2>
                <p className="text-gray-700 mb-4 whitespace-pre-line">
                  {selected.message}
                </p>

                {/* Meta Info */}
                <div className="text-sm text-gray-500 space-y-1">
                  <p>📅 {new Date(selected.createdAt).toLocaleString()}</p>
                  <p>
                    🔒 Visibility:{" "}
                    <span
                      className={`${
                        selected.visibility === "public"
                          ? "text-green-600 font-medium"
                          : "text-red-600 font-medium"
                      }`}
                    >
                      {selected.visibility}
                    </span>
                  </p>
                  {selected.author && (
                    <p>
                      👤 Posted by:{" "}
                      <span className="font-medium text-gray-700">
                        {selected.author.name || selected.author.username}
                      </span>
                    </p>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

