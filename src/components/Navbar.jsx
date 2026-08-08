import { useState } from "react";
import { FaBell } from "react-icons/fa6";
import { motion, AnimatePresence } from "framer-motion";

import ThemeToggle from "./ThemeToggle";
import ProfileMenu from "./ProfileMenu";
import NotificationPanel from "./NotificationPanel";

const Navbar = ({ title, avatar }) => {
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-md dark:bg-slate-900/90 dark:border-slate-700"
    >
      <div className="flex items-center justify-between px-5 py-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {title}
          </h1>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Keep Building 🚀
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Notification Bell */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setShowProfile(false);
                setShowNotifications(!showNotifications);
              }}
              className="relative"
            >
              <FaBell
                size={20}
                className="text-slate-700 dark:text-white"
              />

              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>
            </motion.button>

            <AnimatePresence>
              {showNotifications && (
                <NotificationPanel
                  onClose={() => setShowNotifications(false)}
                />
              )}
            </AnimatePresence>
          </div>

          {/* Profile Avatar */}
          <div className="relative">
            <motion.img
              whileHover={{
                rotate: 360,
                scale: 1.05,
              }}
              transition={{
                duration: 0.8,
              }}
              src={avatar}
              alt="Avatar"
              onClick={() => {
                setShowNotifications(false);
                setShowProfile(!showProfile);
              }}
              className="h-10 w-10 cursor-pointer rounded-full border-2 border-indigo-600 object-cover"
            />

            <AnimatePresence>
              {showProfile && (
                <ProfileMenu
                  onClose={() => setShowProfile(false)}
                />
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;