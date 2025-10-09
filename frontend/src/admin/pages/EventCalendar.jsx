import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function EventCalendar() {
  const [events, setEvents] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  // Detect small screens
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch events
  useEffect(() => {
    (async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/events`);
      const list = (res.data.events || []).map((e) => ({
        id: e._id,
        title: e.title,
        start: e.startDate,
        end: e.endDate || e.startDate,
        type: e.type,
        location: e.location,
      }));
      setEvents(list);
    })();
  }, []);

  return (
    <AdminLayout>
      <div className="p-6 md:p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Event Calendar</h2>

        {isMobile ? (
          // MOBILE: Card/List view
          <div className="flex flex-col gap-4">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-lg shadow p-4">
                <h3 className="text-xl font-semibold mb-1">{event.title}</h3>
                <p className="text-gray-600 mb-1">
                  <strong>Type:</strong> {event.type || "N/A"}
                </p>
                {event.location && (
                  <p className="text-gray-600 mb-1">
                    <strong>Location:</strong> {event.location}
                  </p>
                )}
                <p className="text-gray-500 text-sm">
                  {new Date(event.start).toLocaleString()} -{" "}
                  {new Date(event.end).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        ) : (
          // DESKTOP: FullCalendar view
          <div className="bg-white rounded-lg shadow p-4">
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              headerToolbar={{
                start: "title",
                center: "",
                end: "today prev,next",
              }}
              events={events}
              height="auto"
            />
          </div>
        )}
      </div>
    </AdminLayout>
  );
}




