import { motion } from "framer-motion";
import { useState } from "react";

const NotificationPanel = ({ onClose }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "🔥 Keep your streak alive!",
      time: "2 min ago",
    },
    {
      id: 2,
      title: "📅 Today's challenge is available.",
      time: "1 hour ago",
    },
    {
      id: 3,
      title: "🏆 You earned +50 XP yesterday.",
      time: "Yesterday",
    },
  ]);

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="absolute right-16 top-16 z-50 w-80 rounded-3xl border border-gray-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-800"
    >
      <div className="flex items-center justify-between border-b p-4 dark:border-slate-700">
        <h2 className="text-lg font-bold dark:text-white">
          Notifications
        </h2>

        <button
          onClick={clearNotifications}
          className="text-sm text-red-500 hover:underline"
        >
          Clear
        </button>
      </div>

      <div className="max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            🎉 No new notifications
          </div>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              className="border-b p-4 last:border-none hover:bg-gray-50 dark:border-slate-700 dark:hover:bg-slate-700"
            >
              <p className="font-medium dark:text-white">
                {item.title}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {item.time}
              </p>
            </div>
          ))
        )}
      </div>

      <button
        onClick={onClose}
        className="w-full border-t p-3 font-semibold text-indigo-600 hover:bg-indigo-50 dark:border-slate-700 dark:hover:bg-slate-700"
      >
        Close
      </button>
    </motion.div>
  );
};

export default NotificationPanel;