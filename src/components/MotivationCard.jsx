import { motion } from "framer-motion";

const MotivationCard = () => {
  const quotes = [
    "Consistency beats intensity.",
    "Small progress every day adds up.",
    "Code. Learn. Share. Repeat.",
    "Every commit builds your future.",
  ];

  const quote =
    quotes[new Date().getDate() % quotes.length];

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="rounded-3xl bg-orange-500 text-white p-6 shadow-lg"
    >
      <h2 className="text-xl font-bold">
        💡 Daily Motivation
      </h2>

      <p className="mt-4 text-orange-100 leading-7">
        "{quote}"
      </p>
    </motion.div>
  );
};

export default MotivationCard;