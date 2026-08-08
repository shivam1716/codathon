import { getLevel } from "../utils/levelSystem";

const LevelCard = ({ xp }) => {
  const level = getLevel(xp);

  const percent = Math.min(
    (level.progress / level.next) * 100,
    100
  );

  return (
    <div className="rounded-3xl bg-white p-6 shadow">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">
          Current Level
        </h2>

        <span
          className={`rounded-full px-4 py-1 text-sm font-semibold ${level.color}`}
        >
          {level.name}
        </span>
      </div>

      <div className="mt-6">
        <div className="flex justify-between text-sm">
          <span>{xp} XP</span>

          <span>
            {level.next - level.progress} XP to next level
          </span>
        </div>

        <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-200">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-700"
            style={{
              width: `${percent}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default LevelCard;