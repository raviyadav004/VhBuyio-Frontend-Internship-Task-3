import { useState } from "react";

export default function EditStudentModal({ student, onClose, onUpdate }) {
  const [name, setName] = useState(student.name);
  const [email, setEmail] = useState(student.email);
  const submit = () => {
    onUpdate({ ...student, name, email });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-xl w-80">

        <h2 className="text-xl font-bold mb-4">Edit Student</h2>
        <input value={name} className="w-full mb-3 p-2 border rounded" onChange={(e) => setName(e.target.value)} />
        <input value={email} className="w-full mb-3 p-2 border rounded" onChange={(e) => setEmail(e.target.value)}/>

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button onClick={submit} className="bg-green-500 text-white px-3 py-1 rounded"> Update </button>
        </div>
      </div>
    </div>
  );
}