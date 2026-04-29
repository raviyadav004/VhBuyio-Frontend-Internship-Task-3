import { useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { Search, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import toast from "react-hot-toast";
import { useStudentStore } from "../store/studentStore";
import { useUIStore } from "../store/uiStore";
import StudentVirtualList from "../components/students/StudentVirtualList";
import StudentModal from "../components/students/StudentModal";
import StudentDrawer from "../components/students/StudentDrawer";
import DeleteModal from "../components/ui/DeleteModal";
import StudentSkeleton from "../components/students/StudentSkeleton";
import { debounce } from "../utils/debounce";

const PAGE_SIZE = 8;
export default function Students() {
  const { students, initialize, hasHydrated, addStudent, updateStudent, deleteStudent, } = useStudentStore();
  const { search, page, modalOpen, editData, deleteId, viewStudent, setSearch, setPage, openModal, closeModal, setDeleteId, openView, closeView, } = useUIStore();
  const debounceRef = useRef(null);

  useEffect(() => {
    if (hasHydrated) initialize();
  }, [hasHydrated]);

  useEffect(() => {
    debounceRef.current = debounce((val) => {
      setSearch(val.toLowerCase());
    }, 300);

    return () => debounceRef.current?.cancel?.();
  }, []);

  const handleSearch = (e) => {
    debounceRef.current(e.target.value);
  };

  const filtered = useMemo(() => {
    if (!search) return students;

    return students.filter((s) =>
      `${s.name} ${s.email} ${s.course} ${s.status} ${s.grade}`
        .toLowerCase()
        .includes(search)
    );
  }, [students, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const handleSave = (data) => {
    if (editData) {
      updateStudent(editData.id, data);
      toast.success("Student updated");
    } else {
      addStudent(data);
      toast.success("Student added");
    }
    closeModal();
  };

  const handleDelete = () => {
    deleteStudent(deleteId);
    toast.success("Deleted");
    setDeleteId(null);
  };

  if (!hasHydrated) {
    return <StudentSkeleton />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Students</h1>
          <p className="text-gray-500">Manage students efficiently</p>
        </div>

        <motion.button whileTap={{ scale: 0.95 }} onClick={() => openModal()} className="flex gap-2 px-5 py-3 rounded-xl text-white bg-gradient-to-r from-indigo-500 to-purple-600" > <Plus size={18} /> Add </motion.button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400" />
        <input onChange={handleSearch} className="w-full pl-10 p-3 rounded-xl border" placeholder="Search Students ...." />
      </div>

      <StudentVirtualList students={paginated} startIndex={(page - 1) * PAGE_SIZE} onEdit={openModal} onDelete={setDeleteId} onView={openView} />

      <div className="flex justify-center items-center gap-6">
        <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} >
          <ChevronLeft />
        </button>

        <span>{page} / {totalPages}</span>
        <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} >
          <ChevronRight />
        </button>
      </div>

      <StudentModal open={modalOpen} onClose={closeModal} onSave={handleSave} editData={editData} />
      <DeleteModal open={!!deleteId} onClose={() => setDeleteId(null)} onConfirm={handleDelete} />
      <StudentDrawer open={!!viewStudent} student={viewStudent} onClose={closeView} />
    </div>
  );
}