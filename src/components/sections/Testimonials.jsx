import { motion } from "framer-motion";
import { Star } from "lucide-react";

const data = [
  {
    name: "Ravi Yadav",
    role: "Frontend Developer",
    text: "Insane UI + performance 🔥 absolutely loved it!",
  },
  {
    name: "Bhaskar Joshi",
    role: "Startup Founder",
    text: "This looks like a production SaaS product 💎",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50  dark:from-slate-950 dark:via-slate-900 dark:to-black" />
      <div className="absolute w-[500px] h-[500px] bg-indigo-500/20 blur-[120px] rounded-full top-10 left-1/2 -translate-x-1/2" />
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text"> Loved by Developers 💜 </h2>
        <p className="text-gray-500 mt-4"> Real feedback from real users </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {data.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -10, scale: 1.02 }} transition={{ duration: 0.4 }} className="relative group p-[1px] rounded-3xl  bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            <div className="h-full rounded-3xl p-8  bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">

              <div className="flex gap-1 mb-4 text-yellow-400"> {[...Array(5)].map((_, i) => ( <Star key={i} size={16} fill="currentColor" /> ))} </div>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed"> “{t.text}” </p>

              <div className="mt-6">
                <h4 className="font-semibold text-indigo-600"> {t.name} </h4>
                <span className="text-sm text-gray-500"> {t.role} </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}