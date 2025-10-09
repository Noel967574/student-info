import { useEffect, useState, useRef } from "react";
import axios from "axios";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import AdminLayout from "../components/AdminLayout";

// Expand multi-day events into Day 1, Day 2, etc.
function expandMultiDayEvents(event) {
  const start = new Date(event.startDate);
  const end = new Date(event.endDate);
  const days = [];
  let current = new Date(start);
  let dayCount = 1;
  const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

  while (current <= end) {
    days.push({
      id: `${event._id}-${current.toISOString().split("T")[0]}`,
      title: `${event.title} (Day ${dayCount} of ${totalDays})`,
      start: new Date(current),
      end: new Date(current),
      extendedProps: { ...event, dayCount, totalDays },
    });
    current.setDate(current.getDate() + 1);
    dayCount++;
  }
  return days;
}

export default function AdminArchive() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Search + filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  // Highlight + popup states
  const [highlightedEventId, setHighlightedEventId] = useState(null);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [activeEvent, setActiveEvent] = useState(null);

  const calendarRef = useRef(null);

  // Fetch archived events
  const fetchArchivedEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/events`,
        { params: { archive: true } }
      );
      setEvents(res.data.events || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load archived events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArchivedEvents();
  }, []);

  // Filtering
  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (event.description || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (event.location || "").toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation =
      locationFilter === "all" || event.location === locationFilter;

    const matchesDateFrom = dateFrom
      ? new Date(event.startDate) >= new Date(dateFrom)
      : true;
    const matchesDateTo = dateTo
      ? new Date(event.endDate) <= new Date(dateTo)
      : true;

    return matchesSearch && matchesLocation && matchesDateFrom && matchesDateTo;
  });

  const filteredEventsExpanded = filteredEvents.flatMap((e) =>
    expandMultiDayEvents(e)
  );

  const locations = [
    "all",
    ...new Set(events.map((e) => e.location).filter(Boolean)),
  ];

  // Go to specific match
  const goToMatch = (index) => {
    if (!filteredEvents.length) return;
    setCurrentMatchIndex(index);

    const currentEvent = filteredEvents[index];
    setHighlightedEventId(currentEvent._id);
    setActiveEvent(currentEvent);

    // Scroll table row
    const row = document.getElementById(`row-${currentEvent._id}`);
    if (row) {
      row.scrollIntoView({ behavior: "smooth", block: "center" });
      row.classList.add("bg-yellow-100");
      setTimeout(() => row.classList.remove("bg-yellow-100"), 2000);
    }

    // Jump calendar to event month
    if (calendarRef.current) {
      const api = calendarRef.current.getApi();
      api.gotoDate(new Date(currentEvent.startDate));
    }
  };

  // Auto jump to first match on search
  useEffect(() => {
    if (searchQuery && filteredEvents.length > 0) {
      goToMatch(0);
    } else {
      setHighlightedEventId(null);
      setActiveEvent(null);
    }
  }, [searchQuery]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/api/events/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchArchivedEvents();
    } catch (err) {
      console.error("Failed to delete event:", err);
      alert("Failed to delete event.");
    }
  };

  return (
    <AdminLayout>
      <div className="flex flex-col h-screen bg-gray-50">
        <div className="flex-1 p-6 overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">📂 Archived Events</h2>
          </div>

          {/* Search + Filters */}
          <div className="mb-6 bg-white p-4 rounded-xl shadow border flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
            <input
              type="text"
              placeholder="Search by title, description, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:flex-1 px-3 py-2 border rounded-lg text-sm"
            />

            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full md:w-auto px-3 py-2 border rounded-lg text-sm"
            >
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === "all" ? "All Locations" : loc}
                </option>
              ))}
            </select>

            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <div className="flex gap-2 items-center w-full sm:w-auto">
                <label className="text-sm text-gray-600">From:</label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="px-2 py-1 border rounded-lg text-sm w-full sm:w-auto"
                />
              </div>

              <div className="flex gap-2 items-center w-full sm:w-auto">
                <label className="text-sm text-gray-600">To:</label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="px-2 py-1 border rounded-lg text-sm w-full sm:w-auto"
                />
              </div>
            </div>
          </div>

          {/* Match navigation */}
          {searchQuery && filteredEvents.length > 0 && (
            <div className="mb-4 flex items-center gap-2 text-gray-700 text-sm">
              <span>
                Match {currentMatchIndex + 1} of {filteredEvents.length}
              </span>
              <button
                onClick={() =>
                  goToMatch(
                    (currentMatchIndex - 1 + filteredEvents.length) %
                      filteredEvents.length
                  )
                }
                className="px-2 py-1 border rounded"
              >
                ⬅
              </button>
              <button
                onClick={() =>
                  goToMatch((currentMatchIndex + 1) % filteredEvents.length)
                }
                className="px-2 py-1 border rounded"
              >
                ➡
              </button>
            </div>
          )}

          {/* Calendar */}
          {filteredEventsExpanded.length > 0 && (
            <FullCalendar
              ref={calendarRef}
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              headerToolbar={{
                start: "prev,next today",
                center: "title",
                end: "dayGridMonth,timeGridWeek,timeGridDay",
              }}
              events={filteredEventsExpanded}
              height="auto"
              eventDisplay="block"
              eventClassNames={(arg) =>
                arg.event.extendedProps._id === highlightedEventId
                  ? "bg-blue-500 text-white"
                  : "archived-event"
              }
            />
          )}

          {/* Active Event Popup */}
          {activeEvent && (
            <div className="mt-4 p-4 bg-white border rounded-lg shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-gray-800">
                  {activeEvent.title}
                </h3>
                <button
                  onClick={() => setActiveEvent(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✖
                </button>
              </div>
              <p className="text-gray-600 mb-1">
                <strong>Description:</strong>{" "}
                {activeEvent.description || "N/A"}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Location:</strong>{" "}
                {activeEvent.location || "N/A"}
              </p>
              <p className="text-gray-600 mb-1">
                <strong>Start:</strong>{" "}
                {new Date(activeEvent.startDate).toLocaleString()}
              </p>
              <p className="text-gray-600">
                <strong>End:</strong>{" "}
                {new Date(activeEvent.endDate).toLocaleString()}
              </p>
            </div>
          )}

          {/* Table */}
          {filteredEvents.length > 0 && (
            <div className="mt-8 overflow-x-auto bg-white shadow-lg rounded-lg">
              <table className="min-w-full border border-gray-200 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 border text-left">Title</th>
                    <th className="px-4 py-3 border text-left hidden md:table-cell">Description</th>
                    <th className="px-4 py-3 border text-left">Start</th>
                    <th className="px-4 py-3 border text-left hidden lg:table-cell">End</th>
                    <th className="px-4 py-3 border text-left hidden md:table-cell">Location</th>
                    <th className="px-4 py-3 border text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEvents.map((event, idx) => (
                    <tr
                      key={event._id}
                      id={`row-${event._id}`}
                      className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-blue-50 transition`}
                    >
                      <td className="px-4 py-3 border font-medium">{event.title}</td>
                      <td className="px-4 py-3 border text-gray-600 hidden md:table-cell">
                        {event.description}
                      </td>
                      <td className="px-4 py-3 border text-gray-500">
                        {new Date(event.startDate).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 border text-gray-500 hidden lg:table-cell">
                        {new Date(event.endDate).toLocaleString()}
                      </td>
                      <td className="px-4 py-3 border text-gray-700 hidden md:table-cell">
                        {event.location || "N/A"}
                      </td>
                      <td className="px-4 py-3 border text-center">
                        <button
                          onClick={() => handleDelete(event._id)}
                          className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-xs sm:text-sm"
                        >
                          🗑 Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && !error && filteredEvents.length === 0 && (
            <p className="text-gray-600 mt-6">No archived events found with current filters.</p>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
