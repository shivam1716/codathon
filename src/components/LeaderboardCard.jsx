import { motion } from "framer-motion";
import useStudent from "../hooks/useStudent";

const LeaderboardCard = () => {
  const { student } = useStudent();

  const leaderboard = [
    {
      name: "Aarav",
      xp: 2350,
    },
    {
      name: "Sneha",
      xp: 2280,
    },
    {
      name: student.name || "You",
      xp: student.xp,
    },
  ];

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="rounded-3xl bg-gradient-to-r from-yellow-400 to-orange-500 p-6 text-white shadow-lg"
    >
      <h2 className="text-lg font-bold">
        🏆 Leaderboard
      </h2>

      <div className="mt-5 space-y-3">

        {leaderboard.map((user, index) => (

          <div
            key={user.name}
            className="flex justify-between items-center"
          >

            <span>
              #{index + 1} {user.name}
            </span>

            <span className="font-bold">
              {user.xp} XP
            </span>

          </div>

        ))}

      </div>

    </motion.div>
  );
};

export default LeaderboardCard;