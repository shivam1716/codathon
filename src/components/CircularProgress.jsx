import { motion } from "framer-motion";

const CircularProgress = ({
  completed,
  total,
  size = 180,
  strokeWidth = 14,
}) => {
  const percentage = Math.round((completed / total) * 100);

  const radius = (size - strokeWidth) / 2;

  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <div
        className="relative"
        style={{
          width: size,
          height: size,
        }}
      >
        <svg
          width={size}
          height={size}
          className="-rotate-90"
        >
          {/* Background Circle */}

          <circle
            stroke="#E5E7EB"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />

          {/* Animated Progress */}

          <motion.circle
            stroke="#4F46E5"
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            r={radius}
            cx={size / 2}
            cy={size / 2}
            strokeDasharray={circumference}
            initial={{
              strokeDashoffset: circumference,
            }}
            animate={{
              strokeDashoffset: offset,
            }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
            }}
          />
        </svg>

        {/* Percentage */}

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-4xl font-bold text-indigo-600">
            {percentage}%
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Completed
          </p>
        </div>
      </div>

      <div className="mt-5 text-center">
        <h3 className="text-lg font-bold">
          {completed} / {total} Days
        </h3>

        <p className="text-gray-500">
          Keep your streak alive 🔥
        </p>
      </div>
    </div>
  );
};

export default CircularProgress;