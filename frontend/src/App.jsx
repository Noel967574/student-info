import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import Dashboard from "./admin/pages/Dashboard";
import Users from "./admin/pages/Users"; // ✅ FIX: use Users.jsx
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./routes/protectedRoutes";
import UserDetails from "./admin/pages/UserDetails";
import EditUser from "./admin/pages/EditUser";
import EventsPage from "./pages/EventsPage";

// user dashboard imports
import UserDashboard from "./userDashboard/pages/Dashboard";
import Profile from "./userDashboard/pages/Profile";

// admin events
import AdminEvents from "./admin/pages/AdminEvents";
import EventDetails from "./admin/pages/EventDetails";
import EventCalendar from "./admin/pages/EventCalendar";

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

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} /> {/* ✅ FIX */}
          <Route path="/user-details/:id" element={<UserDetails />} />
          <Route path="/edit-user/:id" element={<EditUser />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/admin/calendar" element={<EventCalendar />} />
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



