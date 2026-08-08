import { motion } from "framer-motion";
import {
  FaFire,
  FaBolt,
  FaCheckCircle,
} from "react-icons/fa";

import useStudent from "../hooks/useStudent";

const StatsSummary = () => {
  const { student } = useStudent();

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white shadow-lg"
    >
      <h2 className="text-xl font-bold">
        Your Statistics
      </h2>

      <div className="grid grid-cols-3 gap-4 mt-6">

        <div className="text-center">
          <FaFire
            className="mx-auto"
            size={22}
          />

          <h3 className="text-2xl font-bold mt-2">
            {student.streak}
          </h3>

          <p className="text-sm">
            Streak
          </p>
        </div>

        <div className="text-center">
          <FaBolt
            className="mx-auto"
            size={22}
          />

          <h3 className="text-2xl font-bold mt-2">
            {student.xp}
          </h3>

          <p className="text-sm">
            XP
          </p>
        </div>

        <div className="text-center">
          <FaCheckCircle
            className="mx-auto"
            size={22}
          />

          <h3 className="text-2xl font-bold mt-2">
            {student.completedDays}
          </h3>

          <p className="text-sm">
            Completed
          </p>
        </div>

      </div>

    </motion.div>
  );
};

export default StatsSummary;