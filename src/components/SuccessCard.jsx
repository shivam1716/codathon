import { motion } from "framer-motion";

const SuccessCard = ({ onContinue }) => {
  return (
    <motion.div
      initial={{
        scale: 0.5,
        opacity: 0,
      }}
      animate={{
        scale: 1,
        opacity: 1,
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5"
    >
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl">

        <div className="text-7xl">
          🎉
        </div>

        <h2 className="mt-5 text-3xl font-bold">
          Challenge Completed!
        </h2>

        <p className="mt-4 text-gray-500">
          Amazing work!
          <br />
          Your GitHub and LinkedIn submissions have been recorded.
        </p>

        <button
          onClick={onContinue}
          className="mt-8 w-full rounded-2xl bg-indigo-600 py-4 font-bold text-white"
        >
          Continue
        </button>

      </div>
    </motion.div>
  );
};

export default SuccessCard;