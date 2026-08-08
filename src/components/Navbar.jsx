import { Bell, Flame } from "lucide-react";
import { motion } from "framer-motion";
import useStudent from "../hooks/useStudent";

const Navbar = () => {
  const { student } = useStudent();

  const hour = new Date().getHours();

  let greeting = "Hello";

  if (hour < 12) greeting = "Good Morning";
  else if (hour < 17) greeting = "Good Afternoon";
  else greeting = "Good Evening";

  const initials = student?.name
    ? student.name
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "ST";

  return (
    <motion.header
      initial={{
        opacity: 0,
        y: -20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      className="mb-8 flex items-center justify-between"
    >
      {/* Left */}

      <div className="flex items-center gap-4">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-lg font-bold text-white shadow-lg">
          {initials}
        </div>

        <div>

          <p className="text-sm text-gray-500">
            {greeting}
          </p>

          <h2 className="text-xl font-bold text-slate-900">
            {student?.name || "Student"}
          </h2>

        </div>

      </div>

      {/* Right */}

      <div className="flex items-center gap-3">

        <motion.div
          whileHover={{
            scale: 1.05,
          }}
          className="flex items-center gap-2 rounded-full bg-orange-100 px-4 py-2 shadow-sm"
        >
          <Flame
            size={18}
            className="text-orange-500"
          />

          <span className="font-semibold text-orange-600">
            {student?.streak || 0}
          </span>
        </motion.div>

        <motion.button
          whileTap={{
            scale: 0.95,
          }}
          whileHover={{
            scale: 1.05,
          }}
          className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg"
        >
          <Bell
            size={22}
            className="text-slate-700"
          />

          <span className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-red-500" />
        </motion.button>

      </div>
    </motion.header>
  );
};

export default Navbar;