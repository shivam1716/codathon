import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import QuickActions from "../components/QuickActions";

const About = () => {
  return (
    <Layout>
      <Navbar
        title="About"
        avatar="https://i.pravatar.cc/150?img=12"
      />

      <div className="space-y-6 px-5 py-6 pb-28">

        {/* Hero */}
        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white shadow-lg">
          <h1 className="text-3xl font-bold">
            ABTalks 🚀
          </h1>

          <p className="mt-3 text-indigo-100 leading-relaxed">
            ABTalks is a 60-Day Coding Challenge designed to help
            Indian college students build consistency, improve coding
            skills, and create a strong public portfolio through
            daily GitHub commits and LinkedIn posts.
          </p>
        </div>

        {/* Mission */}
        <div className="rounded-3xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">
            🎯 Our Mission
          </h2>

          <p className="mt-3 text-gray-600 leading-relaxed">
            We believe that consistency beats intensity.
            Small daily improvements help students become
            confident developers while making their learning
            journey visible to recruiters and the tech community.
          </p>
        </div>

        {/* Features */}
        <div className="rounded-3xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold">
            ✨ App Features
          </h2>

          <ul className="space-y-3 text-gray-600">
            <li>✅ 60-Day Coding Challenge</li>
            <li>🔥 Daily Streak Tracker</li>
            <li>📅 Daily Coding Tasks</li>
            <li>💻 GitHub Submission</li>
            <li>💼 LinkedIn Submission</li>
            <li>🏆 XP & Achievements</li>
            <li>📊 Analytics Dashboard</li>
            <li>🔔 Notification Center</li>
            <li>⚙️ Settings</li>
            <li>🌙 Dark Mode</li>
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="rounded-3xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">
            💻 Built With
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-indigo-50 p-4 text-center font-semibold">
              React.js
            </div>

            <div className="rounded-xl bg-indigo-50 p-4 text-center font-semibold">
              Tailwind CSS
            </div>

            <div className="rounded-xl bg-indigo-50 p-4 text-center font-semibold">
              Framer Motion
            </div>

            <div className="rounded-xl bg-indigo-50 p-4 text-center font-semibold">
              React Router
            </div>
          </div>
        </div>

        {/* Developer */}
        <div className="rounded-3xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">
            👨‍💻 Developer
          </h2>

          <p className="mt-3 text-gray-600">
            Designed and developed as a mobile-first React application
            for the ABTalks UI Design Challenge.
          </p>
        </div>

        {/* Version */}
        <div className="rounded-3xl bg-indigo-50 p-6">
          <h2 className="font-bold">
            📦 Version
          </h2>

          <p className="mt-2 text-gray-700">
            Version 1.0.0
          </p>

          <p className="text-sm text-gray-500 mt-2">
            Mobile-first • React • Tailwind CSS • Framer Motion
          </p>
        </div>

      </div>

      <QuickActions />
      <BottomNav />
    </Layout>
  );
};

export default About;