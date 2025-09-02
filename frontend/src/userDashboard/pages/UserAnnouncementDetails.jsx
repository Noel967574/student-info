import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import axios from "axios";
import { SideBar } from "../components/Sidebar";
import { Calendar, FileText, User } from "lucide-react";

const UserAnnouncementDetails = () => {
  const { token } = useSelector((state) => state.auth);
  const { id } = useParams();
  const [announcement, setAnnouncement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnnouncement = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/announcement/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setAnnouncement(res.data.announcement || null);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch announcement");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchAnnouncement();
  }, [id, token]);

  if (loading) return <div className="p-8 text-gray-100">Loading announcement...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;
  if (!announcement) return <div className="p-8 text-gray-100">Announcement not found.</div>;

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SideBar />
      <div className="flex-1 p-8 ml-64 flex justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-3xl text-gray-900">
          {/* Header */}
          <h2 className="text-3xl font-bold mb-4">{announcement.title}</h2>
          <p className="mb-6 text-gray-700">{announcement.content}</p>

          {/* Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Calendar size={18} />
              <span>{new Date(announcement.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <FileText size={18} />
              <span>Type: {announcement.type}</span>
            </div>
            <div className="flex items-center space-x-2">
              <User size={18} />
              <span>Author: {announcement.author?.name || "N/A"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserAnnouncementDetails;
