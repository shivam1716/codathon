import { motion } from "framer-motion";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-blue-100 dark:from-slate-950 dark:via-slate-900 dark:to-black flex justify-center">

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-[390px] min-h-screen bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
      >
        {children}
      </motion.main>

    </div>
  );
};

export default Layout;