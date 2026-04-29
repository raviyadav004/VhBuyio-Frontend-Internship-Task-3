import { useRef } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import StudentCard from "./StudentCard";

export default function StudentList({ students = [] }) {
  const parentRef = useRef();
  const rowVirtualizer = useVirtualizer({
    count: students.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 110,
  });

  return (
    <div ref={parentRef} className="h-[600px] overflow-auto rounded-2xl border shadow-xl bg-white dark:bg-gray-900" >
      <div style={{ height: `${rowVirtualizer.getTotalSize()}px`, position: "relative",  }} >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const student = students[virtualRow.index];

          return (
            <div key={student.id} className="absolute top-0 left-0 w-full px-4 py-2" style={{ transform: `translateY(${virtualRow.start}px)`, }}>
              <StudentCard student={student} />
            </div>
          );
        })}
      </div>
    </div>
  );
}