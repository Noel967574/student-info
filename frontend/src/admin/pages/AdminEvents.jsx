// src/admin/pages/AdminEvents.jsx
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useNavigate } from "react-router-dom";
import tippy from "tippy.js";
import "tippy.js/dist/tippy.css";

import AdminLayout from "../components/AdminLayout";
import EventForm from "../components/EventForm";

// Expand multi-day events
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
      rawTitle: event.title,
      title:
        event.title.length > 18
          ? `${event.title.slice(0, 18)}... (Day ${dayCount}/${totalDays})`
          : `${event.title} (Day ${dayCount}/${totalDays})`,
      start: new Date(current),
      end: new Date(current),
      extendedProps: { ...event, dayCount, totalDays },
    });
    current.setDate(current.getDate() + 1);
    dayCount++;
  }
  return days;
}

// Highlight match
function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, "gi");
  return text.replace(regex, `<mark class="bg-yellow-200">$1</mark>`);
}

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [viewMode, setViewMode] = useState("active");
  const [search, setSearch] = useState("");
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const navigate = useNavigate();
  const calendarRef = useRef(null);

  // Fetch events
  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/events`,
          { params: { archive: viewMode === "archived" } }
        );
        const expanded = (res.data.events || []).flatMap((e) =>
          expandMultiDayEvents(e)
        );
        setEvents(expanded);
      } catch (err) {
        console.error("❌ Failed to fetch events:", err);
      }
    })();
  }, [viewMode]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this event?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `${import.meta.env.VITE_API_BASE_URL}/api/events/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEvents((prev) => prev.filter((ev) => ev.extendedProps._id !== id));
      setSelectedEvent(null);
    } catch (err) {
      console.error(err);
      alert("Failed to delete event.");
    }
  };

  const handleUpdated = (updated) => {
    setEvents((prev) => {
      const filtered = prev.filter((ev) => ev.extendedProps._id !== updated._id);
      return [...filtered, ...expandMultiDayEvents(updated)];
    });
    setEditingEvent(null);
    setShowForm(false);
  };

  const filteredEvents = events.filter((e) => {
    const q = search.toLowerCase();
    const { rawTitle = "", location = "", author = {} } = e;
    const authorName = author?.name || "";
    return (
      rawTitle.toLowerCase().includes(q) ||
      location.toLowerCase().includes(q) ||
      authorName.toLowerCase().includes(q)
    );
  });

  const goToMatch = (index) => {
    if (!filteredEvents.length || !calendarRef.current) return;
    const event = filteredEvents[index];
    if (event?.start) {
      const api = calendarRef.current.getApi();
      api.gotoDate(event.start);
      setCurrentMatchIndex(index);
    }
  };

  useEffect(() => {
    if (search && filteredEvents.length > 0) goToMatch(0);
  }, [search]);

  return (
    <AdminLayout>
      <div className="flex flex-col min-h-screen bg-gray-50">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center px-4 sm:px-8 py-4 bg-white border-b border-gray-200 shadow-sm gap-3">
          {/* Tabs */}
          <div className="flex gap-4 w-full sm:w-auto justify-center sm:justify-start">
            <button
              onClick={() => setViewMode("active")}
              className={`pb-2 px-3 font-medium text-sm transition ${
                viewMode === "active"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setViewMode("archived")}
              className={`pb-2 px-3 font-medium text-sm transition ${
                viewMode === "archived"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-blue-600"
              }`}
            >
              Archived
            </button>
          </div>

          {/* Search + New Event */}
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3 py-2 rounded-md border border-gray-300 text-sm w-full sm:w-64 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            {viewMode === "active" && (
              <button
                onClick={() => {
                  setEditingEvent(null);
                  setShowForm(true);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md shadow-sm transition w-full sm:w-auto"
              >
                + New Event
              </button>
            )}
          </div>
        </div>

        {/* Main Layout */}
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          {/* Calendar Section - only visible on md+ */}
          <div className="flex-1 p-4 sm:p-8 hidden md:block">
            <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 border border-gray-100">
              <FullCalendar
                ref={calendarRef}
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                headerToolbar={{
                  start: "prev,next today",
                  center: "title",
                  end: "dayGridMonth,timeGridWeek,timeGridDay",
                }}
                events={[...filteredEvents]}
                height="auto"
                eventDisplay="block"
                eventClassNames={() =>
                  viewMode === "archived"
                    ? "bg-gray-400 text-white"
                    : "bg-blue-500 text-white"
                }
                eventContent={(arg) => ({
                  html: highlightMatch(
                    arg.event.extendedProps.title || arg.event.title,
                    search
                  ),
                })}
                eventClick={(info) => {
                  navigate(`/admin/events/${info.event.extendedProps._id}`);
                }}
                eventDidMount={(info) => {
                  const props = info.event.extendedProps;
                  if (viewMode === "archived") return;
                  tippy(info.el, {
                    content: `
                      <div class='text-sm text-gray-800'>
                        <strong>${props.title}</strong><br/>
                        ${new Date(info.event.start).toLocaleDateString()}<br/>
                        ${props.location || "No location"}<br/>
                        <div class='mt-2 flex gap-2'>
                          <button id='edit-${props._id}' class='px-2 py-1 bg-yellow-400 text-gray-800 text-xs rounded'>Edit</button>
                          <button id='del-${props._id}' class='px-2 py-1 bg-red-500 text-white text-xs rounded'>Delete</button>
                        </div>
                      </div>
                    `,
                    allowHTML: true,
                    theme: "light-border",
                    placement: "top",
                    interactive: true,
                    onShow(instance) {
                      setTimeout(() => {
                        const editBtn = document.getElementById(`edit-${props._id}`);
                        const delBtn = document.getElementById(`del-${props._id}`);
                        if (editBtn)
                          editBtn.onclick = (e) => {
                            e.stopPropagation();
                            instance.hide();
                            setEditingEvent(props);
                            setShowForm(true);
                          };
                        if (delBtn)
                          delBtn.onclick = (e) => {
                            e.stopPropagation();
                            instance.hide();
                            handleDelete(props._id);
                          };
                      }, 0);
                    },
                  });
                }}
              />
            </div>
          </div>

          {/* Mobile Cards */}
          <div className="flex-1 p-4 sm:p-6 md:hidden flex flex-col gap-4 overflow-y-auto">
            {filteredEvents.map((ev) => (
              <div
                key={ev.id}
                className="bg-white rounded-xl shadow-md p-4 border border-gray-100 cursor-pointer hover:shadow-lg transition"
                onClick={() => setSelectedEvent(ev.extendedProps)}
              >
                <h4 className="font-semibold text-gray-800 text-md mb-1">
                  {ev.rawTitle}
                </h4>
                <p className="text-sm text-gray-600">
                  {new Date(ev.start).toLocaleDateString()}
                  {ev.end &&
                    ` - ${new Date(ev.end).toLocaleDateString()}`}
                </p>
                <p className="text-sm text-gray-600">
                  {ev.extendedProps.location || "No location"}
                </p>
              </div>
            ))}
          </div>

          {/* Sidebar Form (Responsive Drawer) */}
          {viewMode === "active" && showForm && (
            <div className="fixed md:static inset-0 md:inset-auto bg-black bg-opacity-50 md:bg-transparent flex md:block items-center justify-center z-50">
              <div className="w-[90%] sm:w-[400px] md:w-[360px] border-l md:border-l border-gray-200 bg-white p-6 shadow-2xl md:shadow-inner rounded-xl md:rounded-none overflow-y-auto max-h-[90vh] md:max-h-full">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-gray-700">
                    {editingEvent ? "Edit Event" : "New Event"}
                  </h3>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-gray-400 hover:text-gray-600 text-lg"
                  >
                    ✖
                  </button>
                </div>
                <EventForm
                  selected={editingEvent}
                  onCreated={(ev) =>
                    setEvents((prev) => [...prev, ...expandMultiDayEvents(ev)])
                  }
                  onUpdated={handleUpdated}
                  onClose={() => setShowForm(false)}
                />
              </div>
            </div>
          )}

          {/* Mobile Event Details Modal */}
          {selectedEvent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
              <div className="bg-white p-6 rounded-xl shadow-2xl max-w-md w-[90%] max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {selectedEvent.title}
                  </h3>
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="text-gray-400 hover:text-gray-600 text-lg"
                  >
                    ✖
                  </button>
                </div>

                <p className="text-sm text-gray-700 mb-2">
                  Date: {new Date(selectedEvent.startDate).toLocaleDateString()}{" "}
                  {selectedEvent.endDate &&
                    ` - ${new Date(selectedEvent.endDate).toLocaleDateString()}`}
                </p>

                <p className="text-sm text-gray-700 mb-2">
                  Location: {selectedEvent.location || "No location"}
                </p>

                {selectedEvent.author && (
                  <p className="text-sm text-gray-700 mb-2">
                    Author: {selectedEvent.author.name || "Unknown"}
                  </p>
                )}

                {selectedEvent.description && (
                  <p className="text-sm text-gray-800 mb-4 whitespace-pre-wrap">
                    {selectedEvent.description}
                  </p>
                )}

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditingEvent(selectedEvent);
                      setShowForm(true);
                      setSelectedEvent(null);
                    }}
                    className="px-4 py-2 bg-yellow-400 text-gray-800 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(selectedEvent._id)}
                    className="px-4 py-2 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
