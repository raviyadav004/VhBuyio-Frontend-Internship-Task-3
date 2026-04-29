import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const socialLinks = [
  { icon: FaGithub, link: "#" },
  { icon: FaLinkedin, link: "#" },
  { icon: FaTwitter, link: "#" },
];

const footerLinks = [
  {
    title: "Product",
    items: ["Features", "Pricing", "Updates"],
  },
  {
    title: "Company",
    items: ["About", "Careers", "Contact"],
  },
  {
    title: "Resources",
    items: ["Docs", "Help Center", "Privacy"],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-28 border-t border-white/10 bg-gradient-to-br from-white/60 via-gray-100/40 to-white/30 dark:from-slate-900 dark:via-slate-950 dark:to-black backdrop-blur-2xl">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        <div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text mb-4"> VhBuyio </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed"> Modern student management platform built with premium UI, performance, and scalability in mind 🚀 </p>
          <div className="flex gap-4 mt-6">
            {socialLinks.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.a key={i} href={item.link} whileHover={{ scale: 1.2, y: -4 }} whileTap={{ scale: 0.95 }} className=" p-3 rounded-xl bg-white/60 dark:bg-slate-800/60 backdrop-blur-xl border border-white/20 hover:border-indigo-400 hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all duration-300 " > <Icon size={18} />  </motion.a>
              );
            })}
          </div>
        </div>

        {footerLinks.map((section, i) => (
          <div key={i}>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4"> {section.title} </h3>
            <ul className="space-y-3 text-sm">
              {section.items.map((item, idx) => (
                <li key={idx}>
                  <Link to="#" className=" text-gray-600 dark:text-gray-400 hover:text-indigo-500 relative transition " > {item}
                    <span className=" absolute left-0 -bottom-1 h-[2px] w-0  bg-indigo-500 transition-all duration-300 group-hover:w-full " />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4"> Stay Updated </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4"> Subscribe to get latest updates & features. </p>

          <div className="flex items-center gap-2">
            <input type="email" placeholder="Enter email" className=" flex-1 px-4 py-2 rounded-xl text-sm bg-white/60 dark:bg-slate-800/60 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500   " />
            <button className=" px-4 py-2 rounded-xl text-white text-sm font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-105 transition " > Join </button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mx-6" />
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
        <p>© 2026 VhBuyio. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="#" className="hover:text-indigo-500 transition"> Terms </Link>
          <Link to="#" className="hover:text-indigo-500 transition"> Privacy </Link>
          <Link to="#" className="hover:text-indigo-500 transition"> Security </Link>
        </div>
      </div>
    </footer>
  );
}