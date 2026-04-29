import { motion } from "framer-motion";

const stats = [
  { value: "10K+", label: "Students Managed" },
  { value: "99.9%", label: "Performance" },
  { value: "50+", label: "Institutes" },
  { value: "24/7", label: "Support" },
];

export default function Stats() {
  return (
    <section className="py-28">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 text-center">
        {stats.map((s, i) => (
          <motion.div key={i} whileHover={{ scale: 1.08 }} className="relative p-[1px] rounded-3xl  bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" >
            <div className="rounded-3xl p-6  bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
              <h2 className="text-5xl font-bold bg-gradient-to-r from-indigo-500 to-purple-600 text-transparent bg-clip-text"> {s.value} </h2>
              <p className="text-gray-500 mt-3">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}