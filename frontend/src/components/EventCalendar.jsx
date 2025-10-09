import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";

export default function EventCalendar({ events }) {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events.map((e) => ({
          title: e.title,
          date: e.date,
          id: e._id,
        }))}
      />
    </div>
  );
}





