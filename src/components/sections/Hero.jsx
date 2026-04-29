import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative pt-36 pb-28 px-6 text-center overflow-hidden">
      <div className="absolute inset-0 -z-10  bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100  dark:from-black dark:via-slate-900 dark:to-slate-950" />
      <div className="absolute w-[600px] h-[600px] bg-indigo-500/20 blur-[120px] rounded-full top-20 left-1/2 -translate-x-1/2" />

      <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="text-6xl md:text-7xl font-extrabold leading-tight mb-6  bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500  text-transparent bg-clip-text"> Build Next-Gen <br /> Student Platform </motion.h1>
      <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300 mb-10"> Experience blazing-fast UI, real-time updates, and premium SaaS design. </p>

      <div className="flex justify-center gap-4">
        <button className="px-8 py-3 rounded-xl text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-xl hover:scale-105 transition"> Get Started </button>
        <button className="px-8 py-3 rounded-xl border  hover:bg-gray-100 dark:hover:bg-slate-800 transition"> Live Demo </button>
      </div>
    </section>
  );
}