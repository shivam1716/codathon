import { motion } from "framer-motion";

const UnlockPopup = ({ title }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -80,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
      }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-green-600 px-6 py-3 text-white shadow-xl"
    >
      🎉 Achievement Unlocked: {title}
    </motion.div>
  );
};

export default UnlockPopup;