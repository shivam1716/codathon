import { motion } from "framer-motion";
import {
  FaFire,
  FaCode,
  FaRocket,
  FaMedal,
  FaStar,
  FaLock,
} from "react-icons/fa";

const icons = {
  fire: <FaFire size={28} />,
  code: <FaCode size={28} />,
  rocket: <FaRocket size={28} />,
  medal: <FaMedal size={28} />,
  star: <FaStar size={28} />,
};

const AchievementCard = ({
  title,
  description,
  icon,
  unlocked = true,
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.7,
        y: 30,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      whileHover={{
        scale: 1.05,
      }}
      transition={{
        duration: 0.45,
      }}
      className={`rounded-3xl p-5 shadow-lg transition-all
      ${
        unlocked
          ? "bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white"
          : "bg-gray-100 text-gray-400"
      }`}
    >
      <div className="flex justify-between items-center">
        <div className="text-3xl">
          {unlocked ? icons[icon] : <FaLock size={28} />}
        </div>

        {unlocked && (
          <span className="rounded-full bg-white/20 px-3 py-1 text-xs">
            Unlocked
          </span>
        )}
      </div>

      <h2 className="mt-6 text-lg font-bold">
        {title}
      </h2>

      <p className="mt-2 text-sm opacity-90">
        {description}
      </p>
    </motion.div>
  );
};

export default AchievementCard;