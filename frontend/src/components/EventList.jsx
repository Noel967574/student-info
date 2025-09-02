export default function EventList({ events }) {
  return (
    <div className="space-y-4">
      {events.map((event) => (
        <div key={event._id} className="p-4 border rounded shadow">
          <h2 className="text-lg font-bold">{event.title}</h2>
          <p>{event.description}</p>
          <p className="text-sm text-gray-500">{new Date(event.date).toDateString()}</p>
          <span className="text-xs bg-blue-200 px-2 py-1 rounded">{event.type}</span>
        </div>
      ))}
    </div>
  );
}


