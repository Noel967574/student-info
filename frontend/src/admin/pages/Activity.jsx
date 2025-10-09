// src/admin/pages/Activity.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";

export default function Activity() {
  const [activity, setActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchActivity = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/admin/activity`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setActivity(res.data || []);
    } catch (err) {
      console.error("Error fetching activity:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivity();
  }, []);

  return (
    <AdminLayout>
      <div className="p-6 md:p-10 min-h-screen">
        <h2 className="text-2xl font-bold mb-6">Admin Activity Log</h2>

        {loading ? (
          <p>Loading...</p>
        ) : activity.length === 0 ? (
          <p className="text-gray-500">No activity found.</p>
        ) : (
          <ul className="divide-y divide-gray-200 bg-white rounded-lg shadow-md">
            {activity.map((item, i) => (
              <li key={i} className="p-4 hover:bg-gray-50">
                <p className="font-medium">{item.message}</p>
                <p className="text-sm text-gray-500">
                  {new Date(item.time).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminLayout>
  );
}


