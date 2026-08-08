export const getLevel = (xp) => {
  if (xp < 100) {
    return {
      name: "🌱 Beginner",
      color: "bg-gray-200 text-gray-700",
      progress: xp,
      next: 100,
    };
  }

  if (xp < 300) {
    return {
      name: "🚀 Explorer",
      color: "bg-blue-100 text-blue-700",
      progress: xp - 100,
      next: 200,
    };
  }

  if (xp < 600) {
    return {
      name: "💻 Intermediate",
      color: "bg-green-100 text-green-700",
      progress: xp - 300,
      next: 300,
    };
  }

  if (xp < 1000) {
    return {
      name: "🔥 Advanced",
      color: "bg-orange-100 text-orange-700",
      progress: xp - 600,
      next: 400,
    };
  }

  if (xp < 1500) {
    return {
      name: "🏆 Expert",
      color: "bg-purple-100 text-purple-700",
      progress: xp - 1000,
      next: 500,
    };
  }

  return {
    name: "👑 Legend",
    color: "bg-yellow-100 text-yellow-700",
    progress: 500,
    next: 500,
  };
};