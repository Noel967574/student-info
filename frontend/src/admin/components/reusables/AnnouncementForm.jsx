import { useState, useEffect } from "react";
import { X } from "lucide-react";
import axios from "axios";
import { useSelector } from "react-redux";

export default function AnnouncementForm({ announcement, onClose, onSuccess }) {
  const { token } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    title: "",
    message: "",
    visibility: "public",
    expiresAt: "",
  });
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ error: "", success: "" });

  useEffect(() => {
    if (announcement) {
      setFormData({
        title: announcement.title || "",
        message: announcement.message || "",
        visibility: announcement.visibility || "public",
        expiresAt: announcement.expiresAt
          ? new Date(announcement.expiresAt).toISOString().slice(0, 16)
          : "",
      });
    }
  }, [announcement]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback({ error: "", success: "" });

    try {
      if (announcement) {
        await axios.put(
          `${import.meta.env.VITE_API_BASE_URL}/api/announcements/${announcement._id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setFeedback({ success: "✅ Announcement updated!", error: "" });
      } else {
        await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/announcements`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setFeedback({ success: "✅ Announcement created!", error: "" });
      }

      onSuccess && onSuccess();
      setTimeout(() => onClose(), 800);
    } catch (err) {
      setFeedback({
        error: err.response?.data?.message || "❌ Something went wrong",
        success: "",
      });
    } finally {
      setLoading(false);
    }
  };

  if (!onClose) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 sm:p-6 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md sm:max-w-lg md:max-w-2xl p-5 sm:p-8 relative">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          <X size={24} />
        </button>

        <h2 className="text-xl sm:text-2xl font-bold mb-5 text-gray-800 text-center sm:text-left">
          {announcement ? "Edit Announcement" : "New Announcement"}
        </h2>

        {feedback.error && <p className="text-red-500 mb-3">{feedback.error}</p>}
        {feedback.success && <p className="text-green-600 mb-3">{feedback.success}</p>}

        <form
          onSubmit={handleSubmit}
          className="space-y-4 sm:space-y-5 text-sm sm:text-base max-h-[75vh] overflow-y-auto"
        >
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
              rows={4}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Visibility</label>
            <select
              name="visibility"
              value={formData.visibility}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            >
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Expires At</label>
            <input
              type="datetime-local"
              name="expiresAt"
              value={formData.expiresAt}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Saving..." : announcement ? "Update" : "Create"}
          </button>
        </form>
      </div>
    </div>
  );
}
