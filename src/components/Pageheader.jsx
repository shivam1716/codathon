import { Bell } from "lucide-react";

const PageHeader = ({
  title,
  subtitle,
}) => {
  return (
    <div className="mb-8 flex items-center justify-between">

      <div>
        <p className="text-sm text-gray-500">
          {subtitle}
        </p>

        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          {title}
        </h1>
      </div>

      <button
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-white/70
          shadow-premium
          backdrop-blur-xl
          transition
          hover:scale-105
        "
      >
        <Bell size={22} />
      </button>

    </div>
  );
};

export default PageHeader;