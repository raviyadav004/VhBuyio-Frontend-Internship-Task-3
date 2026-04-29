import { motion, AnimatePresence } from "framer-motion";
import { X, User, Mail, Hash } from "lucide-react";

export default function StudentDrawer({ open, onClose, student }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" />
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.25 }} className=" fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] sm:w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 shadow-[0_20px_60px_rgba(0,0,0,0.25)] "  >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold"> Student Details </h2>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-700 transition" > <X size={18} /> </button>
            </div>

            {student ? (
              <div className="space-y-5">
                <ViewField icon={<User size={16} />} value={student.name} label="Name" />
                <ViewField icon={<Mail size={16} />} value={student.email} label="Email" />
                <ViewField icon={<Hash size={16} />} value={student.age} label="Age" />
                <SelectView label="Course" value={student.course} />
                <SelectView label="Grade" value={student.grade} />
                <SelectView label="Status" value={student.status} />
              </div>
            ) : (
              <p className="text-center text-gray-500">No data</p>
            )}

            <button onClick={onClose} className=" w-full mt-6 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-[1.02] active:scale-95 transition " > Close </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ViewField({ icon, value, label }) {
  return (
    <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"> {icon} </div>
      <input value={value} disabled className=" w-full pl-10 pr-3 pt-5 pb-2 rounded-xl border bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-100 "/>
      <label className=" absolute left-10 -top-2 px-1 text-xs bg-white dark:bg-slate-900 text-gray-500 dark:text-gray-400 " > {label} </label>
    </div>
  );
}

function SelectView({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1"> {label} </p>
      <div className="  w-full p-3 rounded-xl border  bg-gray-100 dark:bg-slate-800  text-gray-800 dark:text-gray-100  font-medium " > {value} </div>
    </div>
  );
}