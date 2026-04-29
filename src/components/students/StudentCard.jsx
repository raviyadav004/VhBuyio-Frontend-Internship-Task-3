import { Edit3, Trash2 } from "lucide-react";

export default function StudentCard({ student, onEdit, onDelete }) {
  return (
    <div className="p-5 rounded-2xl shadow hover:shadow-xl bg-white dark:bg-slate-900 transition">
      <h3 className="text-lg font-bold">{student.name}</h3>
      <p className="text-sm text-gray-500">{student.email}</p>

      <div className="flex justify-between mt-4">
        <span>{student.course}</span>
        <span>{student.age} yrs</span>
      </div>

      <div className="flex justify-end gap-3 mt-4">
        <button onClick={() => onEdit(student)}>
          <Edit3 size={16} />
        </button>
        <button onClick={() => onDelete(student.id)} className="text-red-500">
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}