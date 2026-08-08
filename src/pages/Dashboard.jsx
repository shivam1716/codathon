import { Link } from "react-router-dom";
import { FaFire, FaBolt, FaRankingStar } from "react-icons/fa6";
import { FaGithub, FaLinkedin, FaArrowRight, FaCheck } from "react-icons/fa";
import Navbar from "../components/Navbar";
import useStudent from "../hooks/useStudent";
import "./Dashboard.css";

const Dashboard = () => {
  const { student, challenges, submissions } = useStudent();

  const safeStudent = student || {
    name: "",
    streak: 0,
    completedDays: 0,
    totalDays: 60,
    xp: 0,
    rank: 0,
    currentDay: 1,
    achievements: [],
  };

  const totalDays = safeStudent.totalDays || 60;

  const completedDays = Math.min(
    safeStudent.completedDays || 0,
    totalDays
  );

  const progress = Math.round(
    (completedDays / totalDays) * 100
  );

  const currentDay = safeStudent.currentDay || 1;

  const todayTask =
    challenges?.[currentDay - 1] || {
      title: "Build something today",
      description:
        "Complete today's coding challenge and share your progress.",
      difficulty: "Medium",
    };

  const achievements = safeStudent.achievements || [];

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="dashboard-page">

      {/* Header */}
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">
            ABTalks • 60 Day Challenge
          </p>

          <h1>
            {getGreeting()},
            <br />

            <span>
              {safeStudent.name || "Student"} 👋
            </span>
          </h1>

          <p className="header-subtitle">
            Keep learning. Keep building. Keep showing up.
          </p>
        </div>

        <div className="profile-avatar">
          {(safeStudent.name || "S").charAt(0).toUpperCase()}
        </div>
      </header>

      {/* Streak */}
      <section className="streak-banner">

        <div className="streak-icon">
          <FaFire />
        </div>

        <div className="streak-content">
          <span className="streak-label">
            CURRENT STREAK
          </span>

          <strong>
            {safeStudent.streak || 0} days
          </strong>

          <p>
            {safeStudent.streak > 0
              ? "You're on fire! Keep it going."
              : "Complete today's task to start your streak."}
          </p>
        </div>

        <div className="streak-flame">
          🔥
        </div>
      </section>

      {/* Progress */}
      <section className="main-progress-card">

        <div className="progress-heading">
          <div>
            <span className="section-label">
              CHALLENGE PROGRESS
            </span>

            <h2>
              Day {currentDay} of {totalDays}
            </h2>
          </div>

          <div className="progress-percentage">
            {progress}%
          </div>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div className="progress-footer">
          <span>
            {completedDays} days completed
          </span>

          <span>
            {totalDays - completedDays} remaining
          </span>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-grid">

        <div className="stat-card xp-card">
          <div className="stat-icon">
            <FaBolt />
          </div>

          <span>XP EARNED</span>

          <strong>
            {safeStudent.xp || 0}
          </strong>

          <small>
            Keep building ⚡
          </small>
        </div>

        <div className="stat-card rank-card">
          <div className="stat-icon">
            <FaRankingStar />
          </div>

          <span>YOUR RANK</span>

          <strong>
            #{safeStudent.rank || "—"}
          </strong>

          <small>
            Among challenge students
          </small>
        </div>

      </section>

      {/* Today's task */}
      <section className="section-block">

        <div className="section-header">
          <div>
            <span className="section-label">
              TODAY'S TASK
            </span>

            <h2>
              Day {currentDay}
            </h2>
          </div>

          <span className="difficulty-badge">
            {todayTask.difficulty || "Medium"}
          </span>
        </div>

        <div className="task-card">

          <div className="task-top">
            <div className="task-number">
              {currentDay}
            </div>

            <div>
              <p className="task-kicker">
                BUILD • LEARN • SHARE
              </p>

              <h3>
                {todayTask.title || "Today's Coding Challenge"}
              </h3>
            </div>
          </div>

          <p className="task-description">
            {todayTask.description ||
              "Complete today's coding challenge and submit your proof of work."}
          </p>

          <div className="proof-row">

            <div className="proof-item">
              <FaGithub />
              <span>GitHub commit</span>
            </div>

            <div className="proof-item">
              <FaLinkedin />
              <span>LinkedIn post</span>
            </div>

          </div>

          <Link
            to="/day/12"
            className="task-button"
          >
            Open today's challenge

            <FaArrowRight />
          </Link>

        </div>
      </section>

      {/* Today's status */}
      {submissions && submissions.length > 0 && (
        <section className="submission-success">

          <div className="success-check">
            <FaCheck />
          </div>

          <div>
            <strong>
              Today's challenge submitted
            </strong>

            <p>
              Great work! Your proof of work is recorded.
            </p>
          </div>

        </section>
      )}

      {/* Learning insight */}
      <section className="insight-card">

        <div className="insight-icon">
          💡
        </div>

        <div>
          <span>
            TODAY'S INSIGHT
          </span>

          <h3>
            Consistency beats intensity.
          </h3>

          <p>
            Even 30 focused minutes today is better
            than waiting for the perfect time to code.
          </p>
        </div>

      </section>

      {/* Achievements */}
      <section className="section-block">

        <div className="section-header">
          <div>
            <span className="section-label">
              ACHIEVEMENTS
            </span>

            <h2>
              Your wins 🏆
            </h2>
          </div>

          <span className="achievement-count">
            {achievements.length}
          </span>
        </div>

        {achievements.length === 0 ? (
          <div className="empty-achievements">
            <div>
              🏆
            </div>

            <h3>
              Your first badge is waiting
            </h3>

            <p>
              Complete your first challenge to unlock an achievement.
            </p>
          </div>
        ) : (
          <div className="achievement-grid">

            {achievements.map((badge, index) => (
              <div
                className="achievement-card"
                key={badge.id || index}
              >
                <div className="achievement-icon">
                  {badge.icon || "🏆"}
                </div>

                <h3>
                  {badge.title}
                </h3>

                <p>
                  {badge.description ||
                    "Achievement unlocked."}
                </p>
              </div>
            ))}

          </div>
        )}

      </section>

      {/* Bottom navigation */}
      <nav className="mobile-bottom-nav">

        <Link
          to="/dashboard"
          className="bottom-nav-item active"
        >
          <span>⌂</span>
          <small>Home</small>
        </Link>

        <Link
          to="/day/12"
          className="bottom-nav-item"
        >
          <span>✓</span>
          <small>Challenge</small>
        </Link>

        <Link
          to="/analytics"
          className="bottom-nav-item"
        >
          <span>↗</span>
          <small>Analytics</small>
        </Link>

        <Link
          to="/settings"
          className="bottom-nav-item"
        >
          <span>⚙</span>
          <small>Settings</small>
        </Link>

      </nav>

    </div>
  );
};

export default Dashboard;