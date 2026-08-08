import { motion } from "framer-motion";
import { FaChartLine } from "react-icons/fa6";
import useStudent from "../hooks/useStudent";

const AnalyticsCard = () => {
  const { student } = useStudent();

  const completion = Math.round(
    (student.completedDays / student.totalDays) * 100
  );

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-lg"
    >
      <div className="flex items-center gap-3">
        <FaChartLine size={24} />
        <h2 className="text-xl font-bold">
          Productivity Analytics
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">

        <div className="text-center">
          <h3 className="text-3xl font-bold">
            {student.completedDays}
          </h3>
          <p className="text-sm text-blue-100">
            Days
          </p>
        </div>

        <div className="text-center">
          <h3 className="text-3xl font-bold">
            {completion}%
          </h3>
          <p className="text-sm text-blue-100">
            Complete
          </p>
        </div>

        <div className="text-center">
          <h3 className="text-3xl font-bold">
            {student.xp}
          </h3>
          <p className="text-sm text-blue-100">
            XP
          </p>
        </div>

      </div>

    </motion.div>
  );
};

export default AnalyticsCard;