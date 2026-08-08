import { motion } from "framer-motion";

const SkeletonCard = () => {
  return (
    <motion.div
      animate={{
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        repeat: Infinity,
        duration: 1.5,
      }}
      className="rounded-3xl bg-gray-200 dark:bg-slate-700 h-28"
    />
  );
};

export default SkeletonCard;