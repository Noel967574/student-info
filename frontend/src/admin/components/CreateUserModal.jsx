import React, { useState } from "react";
import { X } from "lucide-react";

function CreateUserModal({ isOpen, onClose, onAddUser }) {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    role: "regular",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddUser = async () => {
    setSubmitting(true);
    try {
      await onAddUser(formData);
      setFormData({
        name: "",
        username: "",
        email: "",
        password: "",
        role: "regular",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-md md:max-w-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <X size={22} />
        </button>

        <h2 className="text-xl sm:text-2xl font-semibold mb-5 text-gray-800 text-center sm:text-left">
          Add User
        </h2>

        <div className="space-y-4">
          {["name", "username", "email", "password"].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium mb-1 capitalize">
                {field}
              </label>
              <input
                type={field === "password" ? "password" : field === "email" ? "email" : "text"}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
          ))}

          <div>
            <label className="block text-sm font-medium mb-1">Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="admin">Admin</option>
              <option value="regular">Regular</option>
            </select>
          </div>

          <div className="flex flex-col sm:flex-row justify-end gap-3 mt-5">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              onClick={handleAddUser}
              disabled={submitting}
              className={`w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition ${
                submitting ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {submitting ? "Adding..." : "Add User"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateUserModal;
