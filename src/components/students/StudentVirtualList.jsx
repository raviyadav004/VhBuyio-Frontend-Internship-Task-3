import React, { memo, useCallback } from "react";
import { Virtuoso } from "react-virtuoso";
import { motion } from "framer-motion";
import { Edit3, Trash2, Eye } from "lucide-react";

const StatusBadge = memo(({ status }) => (
  <span className={`px-2.5 py-1 text-xs rounded-full font-medium whitespace-nowrap  ${ status === "Active" ? "bg-green-100 text-green-600 dark:bg-green-900/40" : "bg-red-100 text-red-600 dark:bg-red-900/40" }`} > {status} </span>
));

const ActionBtn = ({ children, onClick, variant = "default" }) => {
  const base = "p-2 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2";
  const styles = variant === "danger" ? "hover:bg-red-100 dark:hover:bg-red-900 focus:ring-red-400" : "hover:bg-indigo-100 dark:hover:bg-indigo-900 focus:ring-indigo-400";
  return (
    <button onClick={onClick} className={`${base} ${styles}`}> {children} </button>
  );
};

const StudentRow = memo(function StudentRow({ s, index, startIndex, onEdit, onDelete, onView, }) {
  const handleEdit = useCallback(() => onEdit(s), [s, onEdit]);
  const handleDelete = useCallback(() => onDelete(s.id), [s.id, onDelete]);
  const handleView = useCallback(() => onView(s), [s, onView]);

  return (
    <motion.div layout initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.015 }} transition={{ duration: 0.2 }} className=" relative group rounded-3xl border border-white/20 bg-gradient-to-br from-white/70 to-white/40 dark:from-slate-900/70 dark:to-slate-800/40 backdrop-blur-xl shadow-md hover:shadow-2xl transition-all duration-300 p-4 sm:p-5 md:p-6 " >
      <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-indigo-500/10 to-purple-500/10" />
      <div className="hidden lg:grid grid-cols-6 gap-4 items-center relative z-10">
        <div className="font-bold text-indigo-500 text-sm"> #{startIndex + index + 1} </div>
        <div className="font-semibold truncate">{s.name}</div>
        <div className="text-gray-500 truncate text-sm">{s.email}</div>
        <div className="text-sm">{s.course}</div>

        <div className="flex items-center gap-2">
          <span className="font-medium">{s.age}</span>
          <StatusBadge status={s.status} />
        </div>

        <div className="flex justify-end gap-2">
          <ActionBtn onClick={handleView}> <Eye size={16} /> </ActionBtn>
          <ActionBtn onClick={handleEdit}> <Edit3 size={16} /> </ActionBtn>
          <ActionBtn onClick={handleDelete} variant="danger"> <Trash2 size={16} /> </ActionBtn>
        </div>
      </div>

      <div className="hidden sm:grid lg:hidden gap-4 relative z-10">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-semibold text-lg">{s.name}</p>
            <p className="text-sm text-gray-500 break-all">{s.email}</p>
          </div>

          <div className="flex gap-2">
            <ActionBtn onClick={handleView}> <Eye size={16} /> </ActionBtn>
            <ActionBtn onClick={handleEdit}> <Edit3 size={16} /> </ActionBtn>
            <ActionBtn onClick={handleDelete} variant="danger"> <Trash2 size={16} /> </ActionBtn>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm">
          <Info label="ID" value={`#${startIndex + index + 1}`} highlight />
          <Info label="Course" value={s.course} />
          <Info label="Age" value={s.age} />
        </div>
        <StatusBadge status={s.status} />
      </div>

      <div className="sm:hidden space-y-3 relative z-10">
        <div className="flex justify-between items-center">
          <p className="font-bold text-indigo-500 text-sm"> #{startIndex + index + 1} </p>
          <StatusBadge status={s.status} />
        </div>

        <div>
          <p className="font-semibold">{s.name}</p>
          <p className="text-xs text-gray-500 break-all">{s.email}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <Info label="Course" value={s.course} />
          <Info label="Age" value={s.age} />
        </div>

        <div className="flex gap-2 pt-2">
          <MobileBtn onClick={handleView} label="View" />
          <MobileBtn onClick={handleEdit} label="Edit" />
          <MobileBtn onClick={handleDelete} label="Delete" danger />
        </div>
      </div>
    </motion.div>
  );
});

const Info = ({ label, value, highlight }) => (
  <div>
    <p className="text-gray-400 text-xs">{label}</p>
    <p className={highlight ? "font-bold text-indigo-500" : ""}>{value}</p>
  </div>
);

const MobileBtn = ({ onClick, label, danger }) => (
  <button onClick={onClick} className={`flex-1 p-2 rounded-xl text-sm text-white transition${ danger ? "bg-red-500 hover:bg-red-600" : "bg-indigo-500 hover:bg-indigo-600"}`} > {label} </button>
);

export default function StudentVirtualList({
  students = [],
  onEdit,
  onDelete,
  onView,
  startIndex = 0,
}) {
  if (!students.length) {
    return (
      <div className="text-center py-24 text-gray-500">
        <p className="text-lg font-medium">No Students Found 😶</p>
        <p className="text-sm mt-1">Try changing search or filters</p>
      </div>
    );
  }

  return (
    <div className="w-full h-[72vh]">
      <Virtuoso data={students} overscan={300} increaseViewportBy={200} itemContent={(index, s) => (
          <StudentRow key={s.id} s={s} index={index} startIndex={startIndex} onEdit={onEdit} onDelete={onDelete} onView={onView} />
        )}
      />
    </div>
  );
}