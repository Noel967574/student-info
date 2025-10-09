// src/pages/UserEvents.jsx
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import tippy from "tippy.js";
import "tippy.js/dist/tippy.css";
import Header from "../components/reusables/Header";

// ✅ Expand multi-day events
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
        event.title.length > 15
          ? `${event.title.slice(0, 15)}... (Day ${dayCount} of ${totalDays})`
          : `${event.title} (Day ${dayCount} of ${totalDays})`,
      start: new Date(current),
      end: new Date(current),
      extendedProps: { ...event, dayCount, totalDays },
    });
    current.setDate(current.getDate() + 1);
    dayCount++;
  }
  return days;
}

// ✅ Group events by date (for mobile list view)
function groupEventsByDate(events) {
  return events.reduce((acc, e) => {
    const dateKey = new Date(e.start).toDateString();
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(e);
    return acc;
  }, {});
}

export default function UserEvents() {
  const [events, setEvents] = useState([]);
  const [viewMode, setViewMode] = useState("active"); // active | archived
  const [search, setSearch] = useState("");
  const [isMobile, setIsMobile] = useState(window.innerWidth < 640);
  const [selectedEvent, setSelectedEvent] = useState(null); // ✅ For modal
  const calendarRef = useRef(null);

  // ✅ Detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Fetch events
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

  // ✅ Filter search
  const filteredEvents = events.filter((e) =>
    e.rawTitle.toLowerCase().includes(search.toLowerCase())
  );

  const groupedEvents = groupEventsByDate(filteredEvents);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="pt-24 px-4 sm:px-6 md:px-10 lg:px-24 max-w-7xl mx-auto">
        {/* Tabs + Search */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => setViewMode("active")}
              className={`pb-2 px-3 font-medium ${
                viewMode === "active"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setViewMode("archived")}
              className={`pb-2 px-3 font-medium ${
                viewMode === "archived"
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Archived Events
            </button>
          </div>

          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded px-3 py-2 w-full sm:w-64 text-sm"
          />
        </div>

        {/* ✅ Show List on Mobile, Calendar on Desktop */}
        {isMobile ? (
          <div className="space-y-6">
            {Object.keys(groupedEvents).length === 0 ? (
              <p className="text-gray-500 text-center">No events found.</p>
            ) : (
              Object.entries(groupedEvents).map(([date, evs]) => (
                <div key={date}>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {date}
                  </h3>
                  <div className="space-y-3">
                    {evs.map((e) => (
                      <div
                        key={e.id}
                        onClick={() => setSelectedEvent(e)} // ✅ Open modal
                        className="bg-white rounded-lg shadow-sm p-4 border hover:shadow-md transition cursor-pointer"
                      >
                        <h4 className="font-medium text-gray-900">
                          {e.rawTitle}
                        </h4>
                        <p className="text-sm text-gray-600">
                          📍 {e.extendedProps.location || "No location"}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-2 sm:p-4">
            <FullCalendar
              ref={calendarRef}
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              headerToolbar={{
                start: "prev,next today",
                center: "title",
                end: "dayGridMonth,timeGridWeek,timeGridDay",
              }}
              events={filteredEvents}
              height="auto"
              contentHeight="auto"
              eventDisplay="block"
              eventClassNames={() =>
                viewMode === "archived" ? "archived-event" : "active-event"
              }
              eventClick={(info) => {
                setSelectedEvent(info.event.extendedProps);
              }}
              eventDidMount={(info) => {
                const props = info.event.extendedProps;
                tippy(info.el, {
                  content: `<div class="text-sm">
                    <strong>${props.title}</strong><br/>
                    ${new Date(info.event.start).toLocaleDateString()}<br/>
                    ${props.location || "No location"}
                  </div>`,
                  allowHTML: true,
                  placement: "top",
                  theme: "light-border",
                });
              }}
            />
          </div>
        )}
      </div>

      {/* ✅ Responsive Modal (Desktop = Centered, Mobile = Bottom Sheet) */}
      {selectedEvent && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center sm:justify-center z-50 p-4"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`bg-white shadow-lg w-full sm:max-w-md p-6 relative transform transition-all duration-300
              ${isMobile
                ? "absolute bottom-0 left-0 right-0 rounded-t-2xl animate-slideUp max-h-[80vh] overflow-y-auto"
                : "rounded-lg animate-fadeIn"
              }`}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            {/* Content */}
            <h2 className="text-xl font-semibold mb-2">
              {selectedEvent.rawTitle || selectedEvent.title}
            </h2>
            <p className="text-sm text-gray-600 mb-1">
              📅 {new Date(selectedEvent.start).toLocaleDateString()}
            </p>
            <p className="text-sm text-gray-600 mb-1">
              📍 {selectedEvent.extendedProps?.location || "No location"}
            </p>
            {selectedEvent.extendedProps?.description && (
              <p className="text-sm text-gray-700 mt-3">
                {selectedEvent.extendedProps.description}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
