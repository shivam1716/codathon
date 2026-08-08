import React from "react";

const MobileContainer = ({ children }) => {
  return (
    <div
      className="
      min-h-screen
      w-full
      max-w-[390px]
      bg-slate-50
      shadow-2xl
      overflow-hidden
      relative
      "
    >
      {children}
    </div>
  );
};

export default MobileContainer;