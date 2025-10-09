import { useEffect, useState } from "react";
import axios from "axios";
import EventCalendar from "../components/EventCalendar";
import EventList from "../components/EventList";

export default function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [archive, setArchive] = useState("false");

  useEffect(() => {
    const fetchEvents = async () => {
      const res = await axios.get("http://localhost:5000/api/events", {
        params: { search, type: filter, archive },
      });
      setEvents(res.data);
    };
    fetchEvents();
  }, [search, filter, archive]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Event Calendar</h1>

      {/* Search & Filter */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search events..."
          className="border p-2 rounded w-1/3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All Types</option>
          <option value="exam">Exam</option>
          <option value="meeting">Meeting</option>
          <option value="holiday">Holiday</option>
          <option value="workshop">Workshop</option>
        </select>
        <select
          className="border p-2 rounded"
          value={archive}
          onChange={(e) => setArchive(e.target.value)}
        >
          <option value="false">Upcoming</option>
          <option value="true">Archive</option>
        </select>
      </div>

      <EventCalendar events={events} />
      <div className="mt-6">
        <EventList events={events} />
      </div>
    </div>
  );
}




