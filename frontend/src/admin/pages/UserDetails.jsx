import { User, Mail, Calendar, Briefcase, Key } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { useParams } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";

const UserDetails = () => {
  const { token } = useSelector((state) => state.auth);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/user/user-details/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const fetchedUser = res.data.userDetails;

        if (!fetchedUser) {
          setError("No user found");
          return;
        }
        setUser(fetchedUser);
        setError("");
      } catch (error) {
        console.error(error);
        setError(
          error.response?.data?.message || "Failed to fetch user details"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUserDetails();
  }, [id, token]);

  if (loading)
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-[70vh] text-gray-500">
          Loading user details...
        </div>
      </AdminLayout>
    );

  if (error)
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-[70vh] text-red-500">
          {error}
        </div>
      </AdminLayout>
    );

  if (!user)
    return (
      <AdminLayout>
        <div className="flex justify-center items-center h-[70vh] text-gray-500">
          User not found.
        </div>
      </AdminLayout>
    );

  return (
    <AdminLayout>
      <div className="min-h-screen w-full p-4 md:p-8 flex justify-center items-start bg-gray-100">
        <div className="relative w-full max-w-3xl p-6 md:p-8 rounded-2xl shadow-2xl bg-white/20 backdrop-blur-lg border border-white/30">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start mb-8 border-b border-white/30 pb-4 gap-4">
            <div className="w-20 h-20 flex items-center justify-center bg-blue-500/60 text-white rounded-full font-bold text-3xl uppercase shadow-lg">
              {user.name?.charAt(0) || "U"}
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl md:text-3xl font-bold drop-shadow-lg text-white">
                {user.name || "Unknown User"}
              </h2>
              <p
                className={`mt-2 px-3 py-1 rounded-full inline-block text-sm font-semibold shadow-md text-white ${
                  user.role === "Admin"
                    ? "bg-red-500/70"
                    : user.role === "Editor"
                    ? "bg-yellow-500/70"
                    : "bg-green-500/70"
                }`}
              >
                {user.role || "User"}
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-white">
            <DetailItem icon={<Mail size={20} />} label="Email" value={user.email} />
            <DetailItem icon={<User size={20} />} label="Username" value={user.username} />
            {user.createdAt && (
              <DetailItem
                icon={<Calendar size={20} />}
                label="Joined"
                value={new Date(user.createdAt).toLocaleDateString()}
              />
            )}
            <DetailItem icon={<Key size={20} />} label="User ID" value={user._id} />
            {user.team && <DetailItem icon={<Briefcase size={20} />} label="Team" value={user.team} />}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-start space-x-3">
    <div className="text-white/80">{icon}</div>
    <div>
      <p className="text-xs font-medium text-white/80 uppercase">{label}</p>
      <p className="text-base font-semibold drop-shadow">{value || "—"}</p>
    </div>
  </div>
);

export default UserDetails;


