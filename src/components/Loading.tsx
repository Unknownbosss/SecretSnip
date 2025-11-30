import { AnimatePresence, motion } from "motion/react";
import { ColorRing } from "react-loader-spinner";

const Loading = () => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15, delay: 0.1 }}
        className="bg-white dark:bg-neutral-900 border border-neutral-700 rounded-xl w-full max-w-md shadow-xl p-6"
      >
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <ColorRing
            visible={true}
            height="80"
            width="80"
            ariaLabel="color-ring-loading"
            wrapperStyle={{}}
            wrapperClass="color-ring-wrapper"
            colors={["#e15b64", "#f47e60", "#f8b26a", "#abbd81", "#849b87"]}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Loading;
