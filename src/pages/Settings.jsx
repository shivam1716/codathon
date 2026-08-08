import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";

const Settings = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(true);

  const email =
    localStorage.getItem("studentEmail") || "Guest";

  const logout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("studentEmail");
    navigate("/");
  };

  const resetProgress = () => {
    if (window.confirm("Reset all your challenge progress?")) {
      localStorage.removeItem("student");
      localStorage.removeItem("submissions");

      window.location.reload();
    }
  };

  return (
    <Layout>
      <Navbar
        title="Settings"
        avatar="https://i.pravatar.cc/150?img=12"
      />

      <div className="space-y-5 px-5 py-6 pb-24">
        <div className="rounded-3xl bg-white p-6 shadow-lg dark:bg-slate-800">
          <h2 className="text-xl font-bold dark:text-white">
            Profile
          </h2>

          <p className="mt-3 text-gray-500">
            Email
          </p>

          <p className="font-semibold dark:text-white">
            {email}
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-lg dark:bg-slate-800">
          <div className="flex items-center justify-between">
            <span className="font-semibold dark:text-white">
              Notifications
            </span>

            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />
          </div>
        </div>

        <button
          onClick={resetProgress}
          className="w-full rounded-2xl bg-yellow-500 py-4 font-bold text-white"
        >
          Reset Progress
        </button>

        <button
          onClick={logout}
          className="w-full rounded-2xl bg-red-600 py-4 font-bold text-white"
        >
          Logout
        </button>

        <div className="rounded-3xl bg-indigo-50 p-6 dark:bg-slate-800">
          <h2 className="text-lg font-bold dark:text-white">
            About
          </h2>

          <p className="mt-3 text-gray-600 dark:text-gray-300">
            ABTalks Coding Challenge
            <br />
            Version 1.0
            <br />
            Built with React + Tailwind CSS
          </p>
        </div>
      </div>

      <BottomNav />
    </Layout>
  );
};

export default Settings;