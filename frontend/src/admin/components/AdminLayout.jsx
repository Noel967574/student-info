// src/admin/components/AdminLayout.jsx
import { Users, ClipboardList, Calendar, Bell, Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function AdminLayout({ children }) {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <Users className="w-4 h-4" /> },
    { name: "Users", path: "/users", icon: <ClipboardList className="w-4 h-4" /> },
    { name: "Events", path: "/admin/events", icon: <Calendar className="w-4 h-4" /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between bg-white p-4 shadow-md w-full fixed z-50">
        <h2 className="text-xl font-bold">Admin Panel</h2>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-white shadow-md transform transition-transform duration-300 z-40
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 md:static md:flex md:flex-col md:w-64`}
      >
        <h2 className="text-2xl font-bold p-6 border-b hidden md:block">Admin Panel</h2>
        <nav className="flex-1 p-4 mt-16 md:mt-0">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-2 px-4 py-3 rounded mb-2 transition
                ${location.pathname === item.path
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 hover:bg-gray-200"
                }`}
              onClick={() => setSidebarOpen(false)} // close sidebar on mobile after click
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto md:ml-64 pt-16 md:pt-0 transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
