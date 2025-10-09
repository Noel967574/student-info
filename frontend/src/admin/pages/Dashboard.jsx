import { Users, Bell, ArrowRight, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ students: 0, activity: 0 });
  const [activity, setActivity] = useState([]);
  const pollRef = useRef(null);
  const navigate = useNavigate();

  // ✅ Fetch dashboard stats
  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/admin/stats`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setStats({
        students: res.data.students,
        activity: res.data.activity,
      });
    } catch (err) {
      console.error("Failed to fetch dashboard stats:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch recent activity
  const fetchActivity = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `${import.meta.env.VITE_API_BASE_URL}/api/admin/activity`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setActivity(res.data || []);
    } catch (err) {
      console.error("Failed to fetch activity:", err);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchActivity();

    pollRef.current = setInterval(() => {
      fetchStats();
      fetchActivity();
    }, 20000);

    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  return (
    <AdminLayout>
      <div className="p-4 sm:p-6 md:p-10 min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-8 tracking-tight text-center md:text-left">
          Dashboard Overview
        </h2>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <StatCard
            label="Total Students"
            value={stats.students}
            icon={<Users className="text-blue-600" size={36} />}
            color="from-blue-500 to-blue-600"
            loading={loading}
          />
          <StatCard
            label="Total Activity"
            value={stats.activity}
            icon={<Bell className="text-purple-600" size={36} />}
            color="from-purple-500 to-purple-600"
            loading={loading}
          />
        </div>

        {/* Recent Activity Section */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sm:p-8 transition-all hover:shadow-xl">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800">
              Recent Activities
            </h3>
            <button
              onClick={() => navigate("/admin/activity")}
              className="text-blue-600 hover:text-blue-800 flex items-center font-medium"
            >
              View All <ArrowRight className="ml-2" size={18} />
            </button>
          </div>

          {activity.length > 0 ? (
            <ul className="divide-y divide-gray-200">
              {activity.map((item, i) => (
                <li
                  key={i}
                  className="py-3 sm:py-4 flex items-center justify-between hover:bg-gray-50 px-2 sm:px-3 rounded-lg transition"
                >
                  <div className="max-w-[80%]">
                    <p className="font-medium text-gray-800 text-sm sm:text-base">
                      {item.message}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {new Date(item.time).toLocaleString()}
                    </p>
                  </div>
                  <ChevronRight className="text-gray-400" size={18} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center py-6">
              No recent activity yet.
            </p>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({ label, value, icon, color, loading }) {
  return (
    <div
      className={`p-5 sm:p-6 rounded-2xl shadow-md bg-gradient-to-br ${color} text-white flex flex-col sm:flex-row items-center sm:items-start justify-between hover:scale-[1.02] transition-transform`}
    >
      <div className="text-center sm:text-left">
        <p className="text-sm opacity-80">{label}</p>
        <h3 className="text-3xl md:text-4xl font-bold mt-2">
          {loading ? (
            <span className="inline-block h-7 w-20 bg-white/30 rounded animate-pulse" />
          ) : (
            value?.toLocaleString?.() ?? 0
          )}
        </h3>
      </div>
      <div className="mt-3 sm:mt-0 bg-white/20 p-3 rounded-full">{icon}</div>
    </div>
  );
}
