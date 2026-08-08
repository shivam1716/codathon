import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPlus,
  FaGithub,
  FaLinkedin,
  FaCode,
  FaHome,
  FaTimes,
} from "react-icons/fa";

const QuickActions = () => {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const closeMenu = () => setOpen(false);

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-2xl"
      >
        {open ? <FaTimes size={22} /> : <FaPlus size={22} />}
      </motion.button>

      {/* Bottom Sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: 400 }}
            animate={{ y: 0 }}
            exit={{ y: 400 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-0 left-0 right-0 z-40 rounded-t-3xl bg-white p-6 shadow-2xl dark:bg-slate-900"
          >
            <h2 className="mb-6 text-xl font-bold dark:text-white">
              Quick Actions
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => {
                  navigate("/dashboard");
                  closeMenu();
                }}
                className="rounded-2xl bg-indigo-100 p-4 text-center hover:bg-indigo-200"
              >
                <FaHome className="mx-auto mb-2 text-indigo-600" size={24} />
                Dashboard
              </button>

              <button
                onClick={() => {
                  navigate("/day/12");
                  closeMenu();
                }}
                className="rounded-2xl bg-green-100 p-4 text-center hover:bg-green-200"
              >
                <FaCode className="mx-auto mb-2 text-green-600" size={24} />
                Today's Task
              </button>

              <button
                onClick={() => {
                  window.open("https://github.com", "_blank");
                  closeMenu();
                }}
                className="rounded-2xl bg-gray-100 p-4 text-center hover:bg-gray-200"
              >
                <FaGithub className="mx-auto mb-2" size={24} />
                GitHub
              </button>

              <button
                onClick={() => {
                  window.open("https://linkedin.com", "_blank");
                  closeMenu();
                }}
                className="rounded-2xl bg-blue-100 p-4 text-center hover:bg-blue-200"
              >
                <FaLinkedin className="mx-auto mb-2 text-blue-600" size={24} />
                LinkedIn
              </button>
            </div>

            <button
              onClick={closeMenu}
              className="mt-6 w-full rounded-2xl bg-red-500 py-3 font-semibold text-white"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default QuickActions;