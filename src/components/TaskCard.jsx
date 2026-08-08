import { motion } from "framer-motion";

const TaskCard = ({ task }) => {

  return (

    <motion.div

      whileHover={{
        scale:1.02
      }}

      className="rounded-2xl bg-white p-5 shadow"

    >

      <h2 className="font-bold text-xl">

        Today's Task

      </h2>

      <p className="mt-3">

        {task.title}

      </p>

      <span className="mt-4 inline-block rounded-full bg-indigo-100 px-3 py-1 text-indigo-600">

        {task.difficulty}

      </span>

    </motion.div>

  );

};

export default TaskCard;