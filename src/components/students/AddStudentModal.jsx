import { useState } from "react";

export default function AddStudentModal({ onClose, onAdd }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const submit = () => {
    onAdd({ name, email });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl w-80">
        <h2 className="text-xl font-bold mb-4">Add Student</h2>

        <input placeholder="Name" className="w-full mb-3 p-2 border rounded" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" className="w-full mb-3 p-2 border rounded" onChange={(e) => setEmail(e.target.value)} />

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button onClick={submit} className="bg-indigo-500 text-white px-3 py-1 rounded"> Add </button>
        </div>
      </div>
    </div>
  );
}