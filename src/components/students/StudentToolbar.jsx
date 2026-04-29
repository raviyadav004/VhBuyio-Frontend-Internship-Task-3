import { Search, X, Plus } from "lucide-react";

export default function StudentToolbar({ search, setSearch, filter, setFilter, sort, setSort, onAdd, }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
      <div className="relative w-full md:w-80">
        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search students..." className="w-full pl-10 pr-10 py-2 rounded-xl border bg-white dark:bg-slate-900 shadow focus:ring-2 focus:ring-indigo-500 outline-none" />
        {search && (
          <button onClick={() => setSearch("")} className="absolute right-3 top-2 text-gray-400 hover:text-black dark:hover:text-white" > <X size={16} /> </button>
        )}
      </div>

      <select value={filter} onChange={(e) => setFilter(e.target.value)} className="px-4 py-2 rounded-xl border bg-white dark:bg-slate-900" >
        <option value="ALL">All</option>
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)} className="px-4 py-2 rounded-xl border bg-white dark:bg-slate-900" >
        <option value="NEWEST">Newest</option>
        <option value="NAME">Name</option>
        <option value="AGE">Age</option>
      </select>

      <button onClick={onAdd} className="flex items-center gap-2 px-5 py-2 rounded-xl text-white bg-gradient-to-r from-indigo-500 to-purple-600 shadow hover:scale-105 transition" > <Plus size={16} /> Add </button>
    </div>
  );
}