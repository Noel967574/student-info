// src/admin/pages/Dashboard.jsx
import {
  Users,
  ClipboardList,
  Calendar,
  Bell,
  Plus,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import AdminLayout from "../components/AdminLayout";

export default function Dashboard() {
  return (
    <AdminLayout>
      <div className="p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Dashboard Overview</h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Students</p>
              <h3 className="text-2xl font-semibold text-gray-900">1,234</h3>
            </div>
            <Users className="text-blue-500" size={36} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Announcements</p>
              <h3 className="text-2xl font-semibold text-gray-900">567</h3>
            </div>
            <ClipboardList className="text-green-500" size={36} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Upcoming Events</p>
              <h3 className="text-2xl font-semibold text-gray-900">12</h3>
            </div>
            <Calendar className="text-yellow-500" size={36} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Recent Activity</p>
              <h3 className="text-2xl font-semibold text-gray-900">8,901</h3>
            </div>
            <Bell className="text-purple-500" size={36} />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h3>
            <ul className="divide-y divide-gray-200">
              <li className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    New Student Registered: <span className="text-blue-600">Jane Doe</span>
                  </p>
                  <p className="text-sm text-gray-500">2 minutes ago</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </li>
              <li className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    Announcement Published: <span className="text-green-600">Semester Start</span>
                  </p>
                  <p className="text-sm text-gray-500">1 hour ago</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </li>
              <li className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    Event Scheduled: <span className="text-purple-600">Orientation Day</span>
                  </p>
                  <p className="text-sm text-gray-500">3 hours ago</p>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </li>
            </ul>
            <button className="mt-4 text-blue-600 hover:text-blue-800 font-medium flex items-center">
              View All Activity <ArrowRight className="ml-2" size={18} />
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h3>
            <ul className="space-y-3">
              <li>
                <button className="w-full flex items-center p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <Plus className="mr-3" size={20} /> Add New Student
                </button>
              </li>
              <li>
                <button className="w-full flex items-center p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                  <Plus className="mr-3" size={20} /> Publish Announcement
                </button>
              </li>
              <li>
                <button className="w-full flex items-center p-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors">
                  <Plus className="mr-3" size={20} /> Schedule Event
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}



