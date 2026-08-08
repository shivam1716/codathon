import { motion } from "framer-motion";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 py-6 px-3">

      {/* Background Blur */}
      <div className="fixed top-0 left-0 w-72 h-72 bg-indigo-300/30 blur-3xl rounded-full -z-10" />
      <div className="fixed bottom-0 right-0 w-80 h-80 bg-purple-300/30 blur-3xl rounded-full -z-10" />

      {/* Mobile Frame */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .5 }}
        className="
          mx-auto
          w-full
          max-w-[430px]
          min-h-screen
          rounded-[36px]
          border
          border-white/70
          bg-white/80
          backdrop-blur-2xl
          shadow-[0_25px_80px_rgba(79,70,229,.18)]
          overflow-hidden
        "
      >
        <div className="px-6 py-5">
          {children}
        </div>
      </motion.div>

    </div>
  );
};

export default Layout;