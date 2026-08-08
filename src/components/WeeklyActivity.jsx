import { motion } from "framer-motion";

const WeeklyActivity = () => {
  const activity = [
    { day: "Mon", done: true },
    { day: "Tue", done: true },
    { day: "Wed", done: false },
    { day: "Thu", done: true },
    { day: "Fri", done: true },
    { day: "Sat", done: true },
    { day: "Sun", done: false },
  ];

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-3xl bg-white dark:bg-slate-800 shadow-lg p-6"
    >
      <h2 className="text-lg font-bold dark:text-white">
        Weekly Activity
      </h2>

      <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
        Your coding consistency this week
      </p>

      <div className="flex justify-between mt-6">

        {activity.map((item) => (

          <div
            key={item.day}
            className="flex flex-col items-center gap-2"
          >

            <motion.div
              whileHover={{ scale: 1.2 }}
              className={`h-10 w-10 rounded-xl
              ${
                item.done
                  ? "bg-green-500"
                  : "bg-gray-300 dark:bg-slate-600"
              }`}
            />

            <span className="text-xs text-gray-500 dark:text-gray-300">
              {item.day}
            </span>

          </div>

        ))}

      </div>

    </motion.div>
  );
};

export default WeeklyActivity;