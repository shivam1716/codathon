const challengeTitles = [
  "Portfolio Website",
  "Todo App",
  "Weather App",
  "Movie Finder",
  "Calculator",
  "Quiz App",
  "Expense Tracker",
  "Chat UI",
  "Landing Page",
  "Blog Website"
];

const difficulties = ["Easy", "Medium", "Hard"];

const challenges = Array.from({ length: 60 }, (_, index) => ({
  day: index + 1,

  title: challengeTitles[index % challengeTitles.length],

  difficulty: difficulties[index % difficulties.length],

  estimatedTime:
    index % 3 === 0
      ? "1 Hour"
      : index % 3 === 1
      ? "2 Hours"
      : "3 Hours",

  description:
    "Build today's project using HTML, CSS, JavaScript or React. Push your code to GitHub and share your learning on LinkedIn.",

  requirements: [
    "Responsive UI",
    "Clean Code",
    "GitHub Commit",
    "LinkedIn Post"
  ]
}));

export default challenges;