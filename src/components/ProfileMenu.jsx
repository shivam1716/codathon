import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaTrophy,
  FaChartLine,
  FaCog,
  FaQuestionCircle,
  FaInfoCircle,
  FaCalendarAlt,
  FaSignOutAlt,
} from "react-icons/fa";

const ProfileMenu = ({ onClose }) => {
  const navigate = useNavigate();

  const email = localStorage.getItem("studentEmail") || "Guest";

  const goTo = (path) => {
    onClose();
    navigate(path);
  };

  const logout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("studentEmail");

    onClose();
    navigate("/");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25 }}
      className="absolute right-0 top-14 z-50 w-72 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-800"
    >
      {/* Header */}

      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-5 text-white">
        <div className="flex items-center gap-4">
          <img
            src="https://i.pravatar.cc/100?img=12"
            alt="avatar"
            className="h-14 w-14 rounded-full border-2 border-white"
          />

          <div>
            <h2 className="text-lg font-bold">
              {email}
            </h2>

            <p className="text-sm text-indigo-100">
              ABTalks Student
            </p>
          </div>
        </div>
      </div>

      {/* Dashboard */}

      <button
        onClick={() => goTo("/dashboard")}
        className="flex w-full items-center gap-3 px-5 py-4 hover:bg-indigo-50 dark:hover:bg-slate-700"
      >
        <FaUser className="text-indigo-600" />
        Dashboard
      </button>

      {/* Today's Challenge */}

      <button
        onClick={() => goTo("/day/12")}
        className="flex w-full items-center gap-3 px-5 py-4 hover:bg-indigo-50 dark:hover:bg-slate-700"
      >
        <FaCalendarAlt className="text-green-600" />
        Today's Challenge
      </button>

      {/* Achievements */}

      <button
        onClick={() => goTo("/dashboard")}
        className="flex w-full items-center gap-3 px-5 py-4 hover:bg-indigo-50 dark:hover:bg-slate-700"
      >
        <FaTrophy className="text-yellow-500" />
        Achievements
      </button>

      {/* Analytics */}

      <button
        onClick={() => goTo("/analytics")}
        className="flex w-full items-center gap-3 px-5 py-4 hover:bg-indigo-50 dark:hover:bg-slate-700"
      >
        <FaChartLine className="text-blue-600" />
        Analytics
      </button>

      {/* Settings */}

      <button
        onClick={() => goTo("/settings")}
        className="flex w-full items-center gap-3 px-5 py-4 hover:bg-indigo-50 dark:hover:bg-slate-700"
      >
        <FaCog className="text-gray-600" />
        Settings
      </button>

      {/* Help */}

      <button
        onClick={() => goTo("/help")}
        className="flex w-full items-center gap-3 px-5 py-4 hover:bg-indigo-50 dark:hover:bg-slate-700"
      >
        <FaQuestionCircle className="text-purple-600" />
        Help & Support
      </button>

      {/* About */}

      <button
        onClick={() => goTo("/about")}
        className="flex w-full items-center gap-3 px-5 py-4 hover:bg-indigo-50 dark:hover:bg-slate-700"
      >
        <FaInfoCircle className="text-cyan-600" />
        About
      </button>

      {/* Logout */}

      <button
        onClick={logout}
        className="flex w-full items-center gap-3 border-t border-gray-200 px-5 py-4 text-red-600 hover:bg-red-50 dark:border-slate-700 dark:hover:bg-red-900/20"
      >
        <FaSignOutAlt />
        Logout
      </button>
    </motion.div>
  );
};

export default ProfileMenu;