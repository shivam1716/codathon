import useStudent from "../hooks/useStudent";

const ChallengeCalendar = () => {
  const { student } = useStudent();

  const days = Array.from({ length: 60 }, (_, i) => i + 1);

  return (
    <div className="rounded-3xl bg-white p-6 shadow">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">
          60-Day Challenge
        </h2>

        <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-700">
          Day {student.currentDay}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-6 gap-3">
        {days.map((day) => {
          let style =
            "bg-gray-100 text-gray-500";

          if (day < student.currentDay) {
            style =
              "bg-green-500 text-white";
          }

          if (day === student.currentDay) {
            style =
              "bg-indigo-600 text-white ring-4 ring-indigo-200";
          }

          return (
            <div
              key={day}
              className={`flex h-12 w-12 items-center justify-center rounded-xl font-bold transition-all hover:scale-110 ${style}`}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-green-500"></div>
          Completed
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-indigo-600"></div>
          Today
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-gray-200"></div>
          Upcoming
        </div>
      </div>
    </div>
  );
};

export default ChallengeCalendar;