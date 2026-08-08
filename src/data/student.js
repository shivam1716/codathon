const student = {
  id: 1,

  name: "Shivam Singh",

  college: "ABES Engineering College",

  avatar:
    "https://ui-avatars.com/api/?name=Shivam+Singh&background=4f46e5&color=fff",

  currentDay: 12,

  streak: 12,

  xp: 480,

  rank: 128,

  completedDays: 12,

  totalDays: 60,

  joinedOn: "2026-07-27",

  level: "Rising Builder",

  todayCompleted: false,

  github: "https://github.com/shivam",

  linkedin: "https://linkedin.com/in/shivam",
  achievements: [
    {
        id: 1,
        title: "First Commit",
        description: "Submitted your first GitHub commit.",
        icon: "code",
        unlocked: true,
    },
    {
        id: 2,
        title: "7 Day Streak",
        description: "Maintained coding for 7 consecutive days.",
        icon: "fire",
        unlocked: true,
    },
    {
        id: 3,
        title: "Explorer",
        description: "Completed 20 challenge days.",
        icon: "rocket",
        unlocked: true,
    },
    {
        id: 4,
        title: "Halfway Hero",
        description: "Reach Day 30.",
        icon: "star",
        unlocked: false,
    },
    {
        id: 5,
        title: "Challenge Champion",
        description: "Complete all 60 days.",
        icon: "medal",
        unlocked: false,
    },
 ],
};

export default student;