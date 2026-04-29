import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useThemeStore } from "../store/themeStore";

export default function Settings() {
  const { mode, toggleMode } = useThemeStore();
  const dark = mode === "dark";
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1"> Personalize your experience </p>
      </div>

      <motion.div whileHover={{ scale: 1.01 }} className="card flex items-center justify-between" >
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl text-white bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg"> {dark ? <Moon size={20} /> : <Sun size={20} />} </div>

          <div>
            <h3 className="font-semibold text-lg"> Theme Mode </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400"> Switch between light and dark UI </p>
          </div>
        </div>

        <button onClick={toggleMode} className={`relative w-14 h-8 rounded-full transition ${ dark ? "bg-gradient-to-r from-indigo-500 to-purple-600" : "bg-gray-300" }`}  >
          <motion.div layout animate={{ x: dark ? 28 : 4 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center" > {dark ? <Moon size={14} /> : <Sun size={14} />} </motion.div>
        </button>
      </motion.div>

      <div className="text-center pt-10 border-t border-gray-200 dark:border-gray-800">
        <p className="text-sm text-gray-400">VhBuyio • Premium Interface</p>
      </div>
    </div>
  );
}