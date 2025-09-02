import {
  Plus,
  Edit,
  Trash2,
  Eye,
  ArrowRight,
  ChevronRight,
  Search,
  Users,
  ClipboardList,
  Calendar,
  Bell
} from 'lucide-react';

// --- Dashboard Component ---
function DashboardPage() {
  return (
    


    <div className="flex-1 p-8 bg-gray-50 overflow-auto">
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

      {/* Recent Activity / Quick Actions */}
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
  );
}

// --- Students Page ---
function StudentsPage() {
  const students = [
    { id: 1, name: 'Alice Smith', email: 'alice@example.com', course: 'Computer Science' },
    { id: 2, name: 'Bob Johnson', email: 'bob@example.com', course: 'Mathematics' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', course: 'Physics' },
  ];

  return (
    <div className="flex-1 p-8 bg-gray-50 overflow-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Manage Students</h2>

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
        <div className="relative flex items-center w-full md:w-1/3 max-w-sm">
          <Search className="absolute left-3 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search students..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="flex items-center bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-blue-700 transition-colors">
          <Plus className="mr-2" size={20} /> Add New Student
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">{s.name}</td>
                  <td className="px-6 py-4">{s.email}</td>
                  <td className="px-6 py-4">{s.course}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-600 hover:text-blue-900 mr-4"><Edit size={18} /></button>
                    <button className="text-red-600 hover:text-red-900"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// --- Announcements Page ---
function AnnouncementsPage() {
  const announcements = [
    { id: 1, title: 'Semester Start', date: '2025-09-01', status: 'Published' },
    { id: 2, title: 'Library Schedule', date: '2025-09-03', status: 'Draft' },
  ];

  return (
    <div className="flex-1 p-8 bg-gray-50 overflow-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Manage Announcements</h2>
      {/* Add similar search, table, and pagination as StudentsPage */}
    </div>
  );
}

export { DashboardPage, StudentsPage, AnnouncementsPage };



