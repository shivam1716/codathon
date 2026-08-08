import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero = () => {
  return (

    <motion.section

      initial={{ y: 60, opacity: 0 }}

      animate={{ y: 0, opacity: 1 }}

      transition={{
        duration: .7
      }}

      className="px-5 pt-6"

    >

      <motion.div

        whileHover={{
          scale: 1.02
        }}

        className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 p-8 text-white"

      >

        <h1 className="text-4xl font-bold">

          Build Every Day.

        </h1>

        <h2 className="text-4xl font-bold">

          Become Recruiter Ready.

        </h2>

        <p className="mt-5 leading-7 text-indigo-100">

          Join India's most consistent coding challenge.

        </p>

        <Link to="/dashboard">

          <motion.button

            whileTap={{
              scale: .95
            }}

            whileHover={{
              scale: 1.03
            }}

            className="mt-8 w-full rounded-xl bg-white py-4 text-indigo-600 font-bold"

          >

            Start Challenge

          </motion.button>

        </Link>

      </motion.div>

    </motion.section>

  );
};

export default Hero;