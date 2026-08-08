import { useState } from "react";
import { motion } from "framer-motion";

const DailyGoals = () => {
  const [goals, setGoals] = useState([
    {
      title: "Complete today's project",
      done: false,
    },
    {
      title: "Push GitHub commit",
      done: false,
    },
    {
      title: "Publish LinkedIn post",
      done: false,
    },
  ]);

  const toggleGoal = (index) => {
    const updated = [...goals];

    updated[index].done =
      !updated[index].done;

    setGoals(updated);
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-3xl bg-white dark:bg-slate-800 shadow-lg p-6"
    >
      <h2 className="text-lg font-bold dark:text-white">
        Today's Goals
      </h2>

      <div className="space-y-4 mt-5">

        {goals.map((goal, index) => (

          <label
            key={goal.title}
            className="flex items-center gap-3 cursor-pointer"
          >

            <input
              type="checkbox"
              checked={goal.done}
              onChange={() => toggleGoal(index)}
              className="h-5 w-5"
            />

            <span
              className={`${
                goal.done
                  ? "line-through text-gray-400"
                  : "dark:text-white"
              }`}
            >
              {goal.title}
            </span>

          </label>

        ))}

      </div>

    </motion.div>
  );
};

export default DailyGoals;