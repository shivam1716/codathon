import confetti from "canvas-confetti";

export const launchConfetti = () => {
  const duration = 3000;
  const animationEnd = Date.now() + duration;

  const colors = [
    "#4F46E5",
    "#9333EA",
    "#EC4899",
    "#22C55E",
    "#F59E0B",
  ];

  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors,
    });

    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors,
    });

    if (Date.now() < animationEnd) {
      requestAnimationFrame(frame);
    }
  };

  frame();
};