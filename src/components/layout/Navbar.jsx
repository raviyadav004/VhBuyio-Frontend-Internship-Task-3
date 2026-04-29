import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useThemeStore } from "../../store/themeStore";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Students", path: "/students" },
  { name: "Analysis", path: "/analysis" },
  { name: "Settings", path: "/settings" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { mode, toggleMode } = useThemeStore();
  const isDark = mode === "dark";
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${ scrolled ? "bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white/20 shadow-xl" : "bg-transparent" }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-extrabold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-transparent bg-clip-text" > VhBuyio </Link>
          <div className="hidden md:flex items-center gap-4">
            {navItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link key={item.name} to={item.path} className="relative px-4 py-2 rounded-full group" >
                  <span className={`relative z-10 ${ active ? "text-indigo-600" : "text-gray-700 dark:text-gray-300" }`} > {item.name} </span>
                  {active && (
                    <motion.div layoutId="nav-pill" className="absolute inset-0 bg-indigo-100 dark:bg-slate-800 rounded-full" />
                  )}
                </Link>
              );
            })}

            <button onClick={toggleMode} className={`relative w-14 h-8 rounded-full transition ${ isDark ? "bg-gradient-to-r from-indigo-500 to-purple-600" : "bg-gray-300" }`} >
              <motion.div layout className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center" animate={{ x: isDark ? 28 : 4 }} transition={{ type: "spring", stiffness: 400, damping: 25 }} > {isDark ? <Moon size={14} /> : <Sun size={14} />} </motion.div>
            </button>
          </div>

          <button onClick={() => setOpen(true)} className="md:hidden">
            <Menu />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />
            <motion.div initial={{ x: 350 }} animate={{ x: 0 }} exit={{ x: 350 }} transition={{ type: "spring", stiffness: 260, damping: 25 }} className="fixed right-0 top-0 h-full w-[85%] max-w-sm z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border-l border-white/20 shadow-2xl p-6 flex flex-col" >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-semibold tracking-tight"> Navigation </h2>
                <button onClick={() => setOpen(false)} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition" > <X /> </button>
              </div>

              <div className="flex flex-col gap-3"> {navItems.map((item) => {
                  const active = pathname === item.path;
                  return (
                    <Link key={item.name} to={item.path} onClick={() => setOpen(false)} className={`px-4 py-3 rounded-xl transition-all duration-300 ${ active ? "bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg" : "hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300" }`} >   {item.name} </Link>
                  );
                })}
              </div>
              <div className="my-6 border-t border-gray-200 dark:border-gray-700" />

              <button onClick={toggleMode} className="flex items-center justify-between px-4 py-3 rounded-xl bg-gray-100 dark:bg-slate-800 hover:scale-[1.02] transition-all">
                <span className="font-medium"> {isDark ? "Dark Mode" : "Light Mode"} </span> {isDark ? <Moon size={18} /> : <Sun size={18} />}
              </button>

              <div className="mt-auto pt-6 text-center text-sm text-gray-400"> VhBuyio UI System </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}