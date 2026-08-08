import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import QuickActions from "../components/QuickActions";
import CircularProgress from "../components/CircularProgress";
import LevelCard from "../components/LevelCard";
import ChallengeCalendar from "../components/ChallengeCalendar";

import useStudent from "../hooks/useStudent";

const Analytics = () => {
  const { student } = useStudent();

  const completion = Math.round(
    (student.completedDays / student.totalDays) * 100
  );

  return (
    <Layout>
      <Navbar
        title="Analytics"
        avatar="https://i.pravatar.cc/150?img=12"
      />

      <div className="space-y-6 px-5 py-6 pb-28">

        {/* Header */}
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-lg">
          <h1 className="text-2xl font-bold">
            Your Coding Analytics 📈
          </h1>

          <p className="mt-2 text-indigo-100">
            Track your progress throughout the 60-Day Challenge.
          </p>
        </div>

        {/* Animated Circular Progress */}
        <div className="rounded-3xl bg-white p-6 shadow">
          <CircularProgress
            completed={student.completedDays}
            total={student.totalDays}
          />
          <LevelCard xp={student.xp} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-2xl bg-white p-5 shadow">
            <p className="text-gray-500">
              🔥 Current Streak
            </p>

            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              {student.streak}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow">
            <p className="text-gray-500">
              ⭐ XP Earned
            </p>

            <h2 className="mt-2 text-3xl font-bold text-indigo-600">
              {student.xp}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow">
            <p className="text-gray-500">
              ✅ Completed Days
            </p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {student.completedDays}
            </h2>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow">
            <p className="text-gray-500">
              🏆 Rank
            </p>

            <h2 className="mt-2 text-3xl font-bold text-purple-600">
              #{student.rank}
            </h2>
          </div>

        </div>

        {/* Progress Summary */}
        <div className="rounded-3xl bg-white p-6 shadow">

          <div className="flex items-center justify-between">

            <h2 className="text-lg font-bold">
              Overall Completion
            </h2>

            <span className="rounded-full bg-indigo-100 px-4 py-1 text-indigo-600 font-semibold">
              {completion}%
            </span>

          </div>

          <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-gray-200">

            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 transition-all duration-700"
              style={{
                width: `${completion}%`,
              }}
            />

          </div>

          <p className="mt-4 text-gray-600">
            You have completed{" "}
            <strong>{student.completedDays}</strong> out of{" "}
            <strong>{student.totalDays}</strong> challenge days.
          </p>

        </div>

        {/* Recent Activity */}
        <div className="rounded-3xl bg-white p-6 shadow">

          <h2 className="mb-5 text-xl font-bold">
            Recent Activity
          </h2>

          <div className="space-y-4">

            <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4">
              <span className="text-2xl">✅</span>

              <div>
                <h3 className="font-semibold">
                  GitHub Commit Submitted
                </h3>

                <p className="text-sm text-gray-500">
                  Today's repository updated successfully.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-blue-50 p-4">
              <span className="text-2xl">💼</span>

              <div>
                <h3 className="font-semibold">
                  LinkedIn Post Published
                </h3>

                <p className="text-sm text-gray-500">
                  Recruiters can now view today's progress.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-yellow-50 p-4">
              <span className="text-2xl">🔥</span>

              <div>
                <h3 className="font-semibold">
                  Streak Maintained
                </h3>

                <p className="text-sm text-gray-500">
                  Keep coding daily to maintain consistency.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-purple-50 p-4">
              <span className="text-2xl">🏆</span>

              <div>
                <h3 className="font-semibold">
                  XP Increased
                </h3>

                <p className="text-sm text-gray-500">
                  Great work! Keep climbing the leaderboard.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
      <ChallengeCalendar />

      <QuickActions />
      <BottomNav />
    </Layout>
  );
};

export default Analytics;