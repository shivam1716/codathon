import { motion } from "framer-motion";

const LearningInsights = () => {
  const tips = [
    "🔥 Keep your streak alive today.",
    "💡 Push meaningful GitHub commits.",
    "🚀 Write one LinkedIn learning post.",
    "📚 Review yesterday's project for improvements.",
  ];

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-3xl bg-white dark:bg-slate-800 p-6 shadow-lg"
    >
      <h2 className="text-xl font-bold dark:text-white">
        Learning Insights
      </h2>

      <div className="mt-5 space-y-4">

        {tips.map((tip) => (
          <div
            key={tip}
            className="rounded-xl bg-indigo-50 dark:bg-slate-700 p-4"
          >
            <p className="dark:text-white">
              {tip}
            </p>
          </div>
        ))}

      </div>
    </motion.div>
  );
};

export default LearningInsights;