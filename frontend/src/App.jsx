import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Dashboard from "./admin/pages/Dashboard";
import Users from "./admin/pages/Users";
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./routes/protectedRoutes";
import UserDetails from "./admin/pages/UserDetails";
import EditUser from "./admin/pages/EditUser";
import EventsPage from "./pages/EventsPage";
import AnnouncementPage from "./pages/Announcement"; // announcements page

// user dashboard imports
import UserDashboard from "./userDashboard/pages/Dashboard";
import Profile from "./userDashboard/pages/Profile";

// admin events
import AdminEvents from "./admin/pages/AdminEvents";
import EventDetails from "./admin/pages/EventDetails";
import EventCalendar from "./admin/pages/EventCalendar";
import AdminArchive from "./admin/pages/AdminArchive";

// admin announcements
import AdminAnnouncements from "./admin/pages/AdminAnnouncements";

// admin activity (new page)
import Activity from "./admin/pages/Activity";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
        <Route path="/event" element={<EventsPage />} />
        <Route path="/announcement" element={<AnnouncementPage />} />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/user-details/:id" element={<UserDetails />} />
          <Route path="/admin/edit-user/:id" element={<EditUser />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/events/:id" element={<EventDetails />} />
          <Route path="/admin/calendar" element={<EventCalendar />} />
          <Route path="/admin/archive" element={<AdminArchive />} />
          <Route path="/admin/announcements" element={<AdminAnnouncements />} />
          <Route path="/admin/activity" element={<Activity />} /> {/* new route */}
        </Route>

        {/* Protected User Routes */}
        <Route element={<ProtectedRoute allowedRoles={["regular"]} />}>
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
