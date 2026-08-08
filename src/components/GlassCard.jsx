const GlassCard = ({
  children,
  className = "",
}) => {
  return (
    <div
      className={`
        rounded-3xl
        border
        border-white/50
        bg-white/70
        backdrop-blur-xl
        shadow-premium
        p-5
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlassCard;