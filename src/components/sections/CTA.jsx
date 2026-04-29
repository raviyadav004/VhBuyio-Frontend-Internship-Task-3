import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[500px] h-[500px] bg-indigo-500/30 blur-[120px] rounded-full top-0 left-1/4"></div>
        <div className="absolute w-[400px] h-[400px] bg-purple-500/30 blur-[120px] rounded-full bottom-0 right-1/4"></div>
      </div>

      <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} viewport={{ once: true }} className=" max-w-5xl mx-auto text-center bg-white/60 dark:bg-slate-900/60 backdrop-blur-2xl border border-white/20 dark:border-slate-700/40 shadow-[0_20px_60px_rgba(0,0,0,0.25)] rounded-[2rem] p-12 md:p-16 " >
        <h2 className=" text-4xl md:text-5xl font-extrabold mb-6 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text ">  Ready to boost productivity? ⚡ </h2>
        <p className=" text-gray-600 dark:text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto "> Transform the way you manage students with a powerful, modern, and lightning-fast platform designed for efficiency and growth. </p>

        <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} className=" inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all duration-300 " > Get Started Now <ArrowRight size={18} /> </motion.button>
        <p className="mt-6 text-sm text-gray-500 dark:text-gray-400"> No credit card required • Free trial available </p>

      </motion.div>
    </section>
  );
}