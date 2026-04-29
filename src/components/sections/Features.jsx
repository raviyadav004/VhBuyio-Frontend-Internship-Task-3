import { motion } from "framer-motion";
import { Users, Zap, Shield, Database } from "lucide-react";

const features = [
  { icon: Users, title: "Student Management", desc: "Manage thousands effortlessly" },
  { icon: Zap, title: "Blazing Fast", desc: "Optimized & lightning speed UI" },
  { icon: Shield, title: "Secure System", desc: "Enterprise-grade security" },
  { icon: Database, title: "Smart Data", desc: "Powered by modern stack" },
];

export default function Features() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-5xl font-bold">Powerful Features 🚀</h2>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <motion.div key={i} whileHover={{ y: -12 }} className="group relative p-[1px] rounded-3xl  bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" >
            <div className="h-full p-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">

              <f.icon className="mb-4 text-indigo-500 group-hover:scale-110 transition" size={32} />
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}