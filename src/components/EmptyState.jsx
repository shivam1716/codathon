const EmptyState = ({
  title,
  subtitle,
  buttonText,
}) => {
  return (

    <div className="rounded-2xl bg-white shadow p-8 text-center">

      <div className="text-6xl">

        🚀

      </div>

      <h2 className="mt-5 text-2xl font-bold">

        {title}

      </h2>

      <p className="mt-3 text-gray-500">

        {subtitle}

      </p>

      {buttonText && (

        <button className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 text-white">

          {buttonText}

        </button>

      )}

    </div>

  );
};

export default EmptyState;