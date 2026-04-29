import { motion, AnimatePresence } from "framer-motion";

export default function DeleteModal({ open, onClose, onConfirm }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 bg-black/50 backdrop-blur z-40" onClick={onClose} />
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className=" fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl w-full max-w-sm " >
            <h2 className="text-xl font-semibold mb-2"> Delete Student? </h2>
            <p className="text-gray-500 mb-6"> This action cannot be undone. </p>

            <div className="flex justify-end gap-3">
              <button onClick={onClose}>Cancel</button>
              <button onClick={onConfirm} className="px-4 py-2 bg-red-600 text-white rounded-lg" > Delete </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}