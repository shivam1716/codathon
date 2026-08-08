const SectionTitle = ({ title, subtitle }) => {
  return (
    <div className="mb-5">
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-1 text-sm text-gray-500">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;