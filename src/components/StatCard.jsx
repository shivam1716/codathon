const StatCard = ({ title, value, color }) => {
    return (

        <div
            className={`rounded-2xl p-5 text-white ${color}`}
        >

            <p className="text-sm opacity-90">

                {title}

            </p>

            <h2 className="mt-2 text-3xl font-bold">

                {value}

            </h2>

        </div>

    );
};

export default StatCard;