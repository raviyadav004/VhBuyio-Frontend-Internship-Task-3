import { motion } from "framer-motion";

const steps = [
  "Create Account",
  "Add Students",
  "Analyze Data",
  "Manage Efficiently",
];

export default function HowItWorks() {
  return (
    <section className="py-32 px-6 bg-gray-50 dark:bg-slate-950">
      <div className="text-center mb-20">
        <h2 className="text-5xl font-bold">How It Works ⚙️</h2>
      </div>

      <div className="grid md:grid-cols-4 gap-10 max-w-6xl mx-auto">
        {steps.map((step, i) => (
          <motion.div key={i} whileHover={{ y: -8 }} className="p-8 rounded-3xl bg-white dark:bg-slate-900 shadow-xl text-center" >
            <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center  rounded-full text-white font-bold  bg-gradient-to-r from-indigo-500 to-purple-600">{i + 1}</div>
            <p className="font-medium">{step}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}