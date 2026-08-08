import { motion } from "framer-motion";

const ProgressCard = ({ completed, total }) => {

  const percentage =
    Math.round((completed/total)*100);

  return (

    <motion.div

      whileHover={{
        y:-5
      }}

      className="rounded-2xl bg-white p-5 shadow"

    >

      <h2 className="font-bold">

        Overall Progress

      </h2>

      <div className="mt-5 h-3 bg-gray-200 rounded-full overflow-hidden">

        <motion.div

          initial={{
            width:0
          }}

          animate={{
            width:`${percentage}%`
          }}

          transition={{
            duration:1
          }}

          className="h-full bg-indigo-600"

        />

      </div>

      <p className="mt-4 text-gray-500">

        {completed}/{total} Days

      </p>

    </motion.div>

  );

};

export default ProgressCard;