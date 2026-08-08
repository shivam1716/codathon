import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import QuickActions from "../components/QuickActions";

const faqs = [
  {
    question: "How do I maintain my streak?",
    answer:
      "Complete today's challenge and submit both your GitHub commit and LinkedIn post before the deadline.",
  },
  {
    question: "What happens if I miss a day?",
    answer:
      "Missing a day resets your current streak, but you can continue the challenge and rebuild it.",
  },
  {
    question: "Do I need a public GitHub repository?",
    answer:
      "Yes. Your daily GitHub activity is part of your proof of work and helps recruiters see your progress.",
  },
  {
    question: "Can I edit a submission?",
    answer:
      "Yes. You can update your GitHub repository or LinkedIn post before the submission deadline.",
  },
];

const Help = () => {
  return (
    <Layout>
      <Navbar
        title="Help & Support"
        avatar="https://i.pravatar.cc/150?img=12"
      />

      <div className="space-y-6 px-5 py-6 pb-28">

        <div className="rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
          <h1 className="text-2xl font-bold">
            Need Help? 💬
          </h1>

          <p className="mt-2 text-indigo-100">
            Everything you need to successfully complete the 60-Day Challenge.
          </p>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow">
          <h2 className="mb-4 text-xl font-bold">
            Frequently Asked Questions
          </h2>

          <div className="space-y-5">
            {faqs.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border p-4"
              >
                <h3 className="font-semibold">
                  {item.question}
                </h3>

                <p className="mt-2 text-sm text-gray-600">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow">
          <h2 className="mb-3 text-xl font-bold">
            Coding Tips 🚀
          </h2>

          <ul className="list-disc space-y-2 pl-5 text-gray-600">
            <li>Commit your code frequently.</li>
            <li>Write meaningful commit messages.</li>
            <li>Share your learning journey on LinkedIn.</li>
            <li>Don't break your coding streak.</li>
            <li>Practice consistently instead of coding for long hours occasionally.</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow">
          <h2 className="mb-3 text-xl font-bold">
            Contact Support
          </h2>

          <p className="text-gray-600">
            📧 support@abtalks.in
          </p>

          <p className="mt-2 text-gray-600">
            💬 Community Discord (Coming Soon)
          </p>

          <p className="mt-2 text-gray-600">
            📱 WhatsApp Community (Coming Soon)
          </p>
        </div>

      </div>

      <QuickActions />
      <BottomNav />
    </Layout>
  );
};

export default Help;