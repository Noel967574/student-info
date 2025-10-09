import Header from "../components/reusables/Header";
import { useNavigate } from "react-router-dom";
import { Calendar } from "lucide-react"; // Removed Archive since not used

function Home() {
  const navigate = useNavigate();

  const quickLinks = [
    { title: "Event", color: "bg-blue-200", icon: <Calendar size={40} className="text-blue-700 mx-auto mt-6" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 lg:px-24 py-20 gap-10 bg-gradient-to-r from-blue-50 to-blue-100">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 leading-tight">
            Welcome to <span className="text-blue-500">Department Info Board</span>
          </h1>
          <p className="mt-4 text-gray-700 text-lg max-w-lg mx-auto md:mx-0">
            Stay updated with announcements, events, and important departmental information. Browse archives, check upcoming activities, and never miss any notice.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button
              onClick={() => navigate("/event")}
              className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
            >
              View Events
            </button>
          </div>
        </div>
        <div className="flex-1 flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Department Info"
            className="w-80 md:w-96 object-contain"
          />
        </div>
      </section>

      {/* Quick Links */}
            {/* Quick Links */}
      {/* Quick Links */}
<section className="px-6 md:px-16 lg:px-24 py-12 bg-white">
  <h2 className="text-2xl font-bold text-blue-700 mb-8 text-center">
    Quick Links
  </h2>
  <div className="flex justify-center">
    {quickLinks.map((link, i) => (
      <div
        key={i}
        className={`${link.color} rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition cursor-pointer flex flex-col items-center justify-center py-8 w-64`}
        onClick={() => navigate(`/${link.title.toLowerCase()}`)}
      >
        {link.icon}
        <h3 className="text-lg font-semibold text-blue-800 mt-4">{link.title}</h3>
      </div>
    ))}
  </div>
</section>



      {/* About Section */}
      <section className="px-6 md:px-16 lg:px-24 py-16 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-blue-700 mb-4">About This Board</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            This platform keeps students and faculty informed with real-time updates on announcements, events, and departmental activities. Admins can post updates, and users can easily search, filter, and browse past records.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-800 text-white py-6 text-center mt-auto">
        <p>&copy; {new Date().getFullYear()} Department Info Board. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;


