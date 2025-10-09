import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getUsers, deleteUser, addUser } from "../../redux/slices/userSlice";
import { Plus, Trash2, Eye, Search } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreateUserModal from "../components/CreateUserModal";
import Modal from "../components/Modal";
import { useNavigate } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";

export default function AllUsers() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users, loading, error } = useSelector((state) => state.user);

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  useEffect(() => {
    setFilteredUsers(
      users.filter((user) =>
        [user.name, user.email, user.role]
          .join(" ")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm, users]);

  const handleDelete = (id) => {
    setUserToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    dispatch(deleteUser(userToDelete))
      .unwrap()
      .then(() => toast.success("User deleted"))
      .catch((err) => toast.error(err))
      .finally(() => setIsDeleteModalOpen(false));
  };

  const handleAddUser = async (data) => {
  try {
    // dispatch addUser async thunk
    await dispatch(addUser(data)).unwrap();

    // Close modal
    setIsCreateModalOpen(false);

    // Refresh user list after adding
    dispatch(getUsers());

    toast.success("User added successfully!");
  } catch (error) {
    toast.error(`Failed to add user: ${error}`);
  }
};


  const viewUser = (id) => navigate(`/user-details/${id}`);

  return (
    <AdminLayout>
      <div className="p-6">
        <ToastContainer position="top-right" autoClose={3000} />

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <div className="relative w-full md:w-1/3">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
          >
            <Plus className="mr-2" size={18} /> Add User
          </button>
        </div>

        {/* Loading / Error */}
        {loading && <p className="text-center text-gray-500 py-6">Loading users...</p>}
        {error && <p className="text-center text-red-500 py-6">{error}</p>}
        {!loading && filteredUsers.length === 0 && (
          <p className="text-center text-gray-500 py-6">No users found.</p>
        )}

        {/* Users Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {!loading &&
            filteredUsers.map((user) => (
              <div
                key={user._id}
                className="bg-white rounded-lg shadow-md p-6 flex flex-col justify-between hover:shadow-lg transition"
              >
                <div>
                  <h3 className="text-xl font-bold mb-1">{user.name}</h3>
                  <p className="text-gray-600 mb-2">{user.email}</p>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      user.role === "admin"
                        ? "bg-green-200 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {user.role}
                  </span>
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <button
                    className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    onClick={() => viewUser(user._id)}
                    title="View"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    onClick={() => handleDelete(user._id)}
                    title="Delete"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
        </div>

        {/* Modals */}
        <CreateUserModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onAddUser={handleAddUser}
        />
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={confirmDelete}
        />
      </div>
    </AdminLayout>
  );
}


