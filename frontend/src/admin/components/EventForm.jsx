import { useState } from "react";
import axios from "axios";
import { X } from "lucide-react";

export default function EventForm({ selected, onCreated, onUpdated, onClose }) {
  const [title, setTitle] = useState(selected?.title || "");
  const [description, setDescription] = useState(selected?.description || "");
  const [type, setType] = useState(selected?.type || "");
  const [startDate, setStartDate] = useState(
    selected?.startDate ? selected.startDate.slice(0, 10) : ""
  );
  const [endDate, setEndDate] = useState(
    selected?.endDate ? selected.endDate.slice(0, 10) : ""
  );
  const [location, setLocation] = useState(selected?.location || "");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const payload = { title, description, type, startDate, endDate, location };
      let res;

      if (selected?._id) {
        res = await axios.put(
          `${import.meta.env.VITE_API_BASE_URL}/api/events/${selected._id}`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        onUpdated(res.data.event);
      } else {
        res = await axios.post(
          `${import.meta.env.VITE_API_BASE_URL}/api/events`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        onCreated(res.data.event);
      }

      onClose();
    } catch (err) {
      console.error("Failed to save event:", err);
      alert("Error saving event: " + (err.response?.data?.message || err.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md sm:max-w-lg p-5 sm:p-7 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={22} />
        </button>

        <h2 className="text-xl sm:text-2xl font-bold mb-5 text-gray-800 text-center sm:text-left">
          {selected ? "Edit Event" : "Create Event"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 sm:space-y-5 text-sm sm:text-base max-h-[75vh] overflow-y-auto"
        >
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <input
              type="text"
              value={type}
              onChange={(e) => setType(e.target.value)}
              list="event-types"
              placeholder="e.g. exam, meeting, holiday, workshop"
              className="w-full border rounded px-3 py-2"
              required
            />
            <datalist id="event-types">
              <option value="exam" />
              <option value="meeting" />
              <option value="holiday" />
              <option value="workshop" />
              <option value="other" />
            </datalist>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Optional"
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 border rounded hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : selected ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
