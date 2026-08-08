import { motion } from "framer-motion";

const Loader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white">

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: "linear",
        }}
        className="mb-6 h-20 w-20 rounded-full border-4 border-white border-t-transparent"
      />

      <motion.h1
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
        }}
        className="text-4xl font-extrabold"
      >
        ABTalks
      </motion.h1>

      <p className="mt-3 text-indigo-100">
        60-Day Coding Challenge
      </p>

      <p className="mt-8 text-sm text-indigo-200">
        Loading your dashboard...
      </p>

    </div>
  );
};

export default Loader;