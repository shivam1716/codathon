import { FaPlus } from "react-icons/fa";
import { motion } from "framer-motion";

const FloatingButton = () => {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-24 right-5 z-50 h-14 w-14 rounded-full bg-indigo-600 text-white shadow-xl"
    >
      <FaPlus className="mx-auto" />
    </motion.button>
  );
};

export default FloatingButton;