import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Mail, Hash, X } from "lucide-react";

const COURSES = ["B.TECH (CSE)", "BCA", "MBA", "BBA", "B.PHARMA"];
const GRADES = ["A", "B", "C"];
const STATUS = ["Active", "Inactive"];
export default function StudentModal({ open, onClose, onSave, editData }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    course: COURSES[0],
    grade: GRADES[0],
    status: STATUS[0],
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (editData) setForm(editData);
    else
      setForm({
        name: "",
        email: "",
        age: "",
        course: COURSES[0],
        grade: GRADES[0],
        status: STATUS[0],
      });
    setErrors({});
  }, [editData, open]);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name required";
    if (!form.email.includes("@")) newErrors.email = "Invalid email";
    if (!form.age || form.age <= 0) newErrors.age = "Invalid age";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (key, value) => {
    if (key === "age" && value < 0) return;
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise((res) => setTimeout(res, 500));
    onSave(form);
    setLoading(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-md z-40" />
          <motion.div initial={{ opacity: 0, scale: 0.85, y: 80 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.25 }} className=" fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[92%] sm:w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.35)] " >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold"> {editData ? "Edit Student" : "Add Student"} </h2>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-700" > <X size={18} /> </button>
            </div>

            <div className="space-y-5">
              <InputField icon={<User size={16} />} placeholder="Name" value={form.name} onChange={(v) => handleChange("name", v)} error={errors.name} />
              <InputField icon={<Mail size={16} />} placeholder="Email" value={form.email} onChange={(v) => handleChange("email", v)} error={errors.email} />
              <InputField icon={<Hash size={16} />} placeholder="Age" type="number" value={form.age} onChange={(v) => handleChange("age", v)} error={errors.age} />
              <SelectField label="Course" value={form.course} options={COURSES} onChange={(v) => handleChange("course", v)} />
              <SelectField label="Grade" value={form.grade} options={GRADES} onChange={(v) => handleChange("grade", v)} />
              <SelectField label="Status" value={form.status} options={STATUS} onChange={(v) => handleChange("status", v)} />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <button onClick={onClose} className="flex-1 py-3 rounded-xl border hover:bg-gray-100 dark:hover:bg-slate-800 transition" > Cancel </button>
              <button onClick={handleSubmit} disabled={loading} className=" flex-1 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-[1.02] active:scale-95 transition disabled:opacity-50 " > {loading ? "Saving..." : "Save"} </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function InputField({ icon, placeholder, value, onChange, error, type = "text" }) {
  return (
    <div className="relative">
      <div className="absolute left-3 top-3 text-gray-400"> {icon}</div>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={` w-full pl-10 pr-3 py-3 rounded-xl border bg-gray-100 dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none ${error ? "border-red-400" : ""} `} />
      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );
}

function SelectField({ label, value, options, onChange }) {
  return (
    <div>
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      <select value={value} onChange={(e) => onChange(e.target.value)} className=" w-full p-3 rounded-xl borderbg-gray-100 dark:bg-slate-800  focus:ring-2 focus:ring-indigo-500 outline-none "  > {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}