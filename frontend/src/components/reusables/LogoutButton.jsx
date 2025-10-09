import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../redux/slices/authSlice";
import { toast } from "react-toastify";
import { LogOut, Loader2 } from "lucide-react";

export default function LogoutButton({ className = "" }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    setLoading(true);

    setTimeout(() => {
      dispatch(logout()); // ✅ clear redux + token
      toast.info("You have been logged out.");
      window.dispatchEvent(new Event("storage")); // ✅ sync tabs
      navigate("/login"); // ✅ redirect
      setLoading(false);
    }, 1200);
  };

  return (
    <button
      onClick={handleLogout}
      disabled={loading}
      className={`flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-full font-semibold 
        hover:bg-red-600 transition-colors disabled:opacity-50 ${className}`}
    >
      {loading ? (
        <>
          <Loader2 size={18} className="animate-spin" />
          Logging out...
        </>
      ) : (
        <>
          <LogOut size={18} />
          Logout
        </>
      )}
    </button>
  );
}



