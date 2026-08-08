import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import QuickActions from "../components/QuickActions";
import { launchConfetti } from "../utils/confetti";

import useStudent from "../hooks/useStudent";

import {
  FaGithub,
  FaLinkedin,
  FaClock,
  FaFire,
  FaCircleCheck,
} from "react-icons/fa6";

const ChallengeDay = () => {
  const {
    student,
    setStudent,
    challenges,
    submissions,
    setSubmissions,
  } = useStudent();

  const challenge = challenges[student.currentDay - 1];

  const [github, setGithub] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [reflection, setReflection] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if(
        github.trim()==="" ||

        linkedin.trim()===""

    ){
        alert(

            "Both GitHub and LinkedIn links are required."

        );
        return;

    }
    if(
        !github.startsWith("https://github.com")

    ){
        alert(
            "Enter a valid GitHub URL."

        );
        return;

    }
    if(
        !linkedin.startsWith("https://www.linkedin.com")
        &&
        !linkedin.startsWith("https://linkedin.com")

    ){
        alert(
            "Enter a valid LinkedIn URL."

        );
        return;

    }

    const alreadySubmitted = submissions.find(
      (item) => item.day === challenge.day
    );

    if (alreadySubmitted) {
      alert("You have already submitted today's challenge.");
      return;
    }

    const newSubmission = {
      day: challenge.day,
      github,
      linkedin,
      reflection,
      submittedAt: new Date().toLocaleString(),
    };

    setSubmissions([...submissions, newSubmission]);

    setStudent({
      ...student,
      streak: student.streak + 1,
      completedDays: student.completedDays + 1,
      xp: student.xp + 40,
      todayCompleted: true,
    });

    launchConfetti();

    setSubmitted(true);
  };

  return (
    <Layout>
      <Navbar title={`Day ${challenge.day}`} avatar={student.avatar} />

      <div className="px-5 pb-24 space-y-6">

        <div className="pt-4">
          <h1 className="text-3xl font-bold">{challenge.title}</h1>

          <p className="mt-2 text-gray-500">
            {challenge.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">

          <div className="rounded-2xl bg-orange-500 p-5 text-white">
            <FaFire size={22} />

            <h3 className="mt-3">Difficulty</h3>

            <h2 className="text-2xl font-bold">
              {challenge.difficulty}
            </h2>
          </div>

          <div className="rounded-2xl bg-indigo-600 p-5 text-white">
            <FaClock size={22} />

            <h3 className="mt-3">Estimated Time</h3>

            <h2 className="text-2xl font-bold">
              {challenge.estimatedTime}
            </h2>
          </div>

        </div>

        <div className="rounded-2xl bg-white p-5 shadow">

          <h2 className="text-xl font-bold">
            Requirements
          </h2>

          <div className="mt-4 space-y-3">

            {challenge.requirements.map((req) => (

              <div
                key={req}
                className="flex items-center gap-3"
              >
                <FaCircleCheck className="text-green-500" />

                {req}

              </div>

            ))}

          </div>

        </div>

        <div className="rounded-2xl bg-white p-5 shadow">

          <h2 className="text-xl font-bold">
            Submit Proof of Work
          </h2>

          <label className="mt-5 block font-semibold">
            GitHub Repository
          </label>

          <div className="relative">

            <FaGithub className="absolute left-4 top-4 text-gray-400" />

            <input
              className="mt-2 w-full rounded-xl border py-3 pl-11 pr-3"
              placeholder="https://github.com/..."
              value={github}
              onChange={(e) => setGithub(e.target.value)}
            />

          </div>

          <label className="mt-5 block font-semibold">
            LinkedIn Post
          </label>

          <div className="relative">

            <FaLinkedin className="absolute left-4 top-4 text-blue-500" />

            <input
              className="mt-2 w-full rounded-xl border py-3 pl-11 pr-3"
              placeholder="https://linkedin.com/..."
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
            />

          </div>

          <label className="mt-5 block font-semibold">
            Reflection
          </label>

          <textarea
            rows="4"
            className="mt-2 w-full rounded-xl border p-3"
            placeholder="What did you learn today?"
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
          />

          <button
            onClick={handleSubmit}
            className="mt-6 w-full rounded-xl bg-indigo-600 py-4 text-white font-semibold"
          >
            Submit Challenge
          </button>

        </div>

        {submitted && (
            <motion.div
            initial={{
                scale: 0.8,
                opacity: 0,
                y: 20,
            }}
            animate={{
                scale: 1,
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.5,
            }}
            className="rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-center text-white shadow-xl"
            >
                <div className="text-6xl">
                    🎉
                </div>
                <h2 className="mt-4 text-2xl font-bold">
                    Challenge Submitted!
                </h2>

                <p className="mt-3">
                    Your coding streak continues 🔥
                </p>

                <p className="mt-2 text-sm text-green-100">
                    +40 XP earned • Keep going!
                </p>
            </motion.div>
        )}

        {submissions.length > 0 && (

          <div className="rounded-2xl bg-white p-5 shadow">

            <h2 className="text-xl font-bold">
              Previous Submissions
            </h2>

            <div className="mt-5 space-y-3">

              {submissions.map((item) => (

                <div
                  key={item.day}
                  className="rounded-xl border p-4"
                >

                  <p>
                    <b>Day:</b> {item.day}
                  </p>

                  <p className="text-sm text-gray-500">
                    {item.submittedAt}
                  </p>

                </div>

              ))}

            </div>

          </div>

        )}

      </div>
      <QuickActions />

      <BottomNav />

    </Layout>
  );
};

export default ChallengeDay;