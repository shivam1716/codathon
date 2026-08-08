import React from "react";

const PageHeader = ({ title, subtitle }) => {
  return (
    <div className="px-5 pt-8 pb-4">
      <h1 className="text-2xl font-bold">{title}</h1>

      {subtitle && (
        <p className="mt-1 text-sm text-gray-500">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default PageHeader;