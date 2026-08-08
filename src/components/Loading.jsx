import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">

      <motion.div

        animate={{
          rotate:360
        }}

        transition={{
          repeat:Infinity,
          duration:1,
          ease:"linear"
        }}

        className="h-16 w-16 rounded-full border-4 border-indigo-600 border-t-transparent"

      />

    </div>
  );
};

export default Loading;