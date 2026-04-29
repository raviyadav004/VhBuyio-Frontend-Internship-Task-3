import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white dark:bg-[#020617] text-gray-900 dark:text-gray-100">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/3 w-[600px] h-[300px] bg-purple-500/20 blur-[120px] rounded-full" />
      </div>

      <Navbar />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur-xl shadow-xl p-4 sm:p-6 lg:p-8 transition-all duration-300"> {children} </div>
        </div>
      </main>

      <Footer />

    </div>
  );
}