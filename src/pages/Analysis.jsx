import useStudents from "../hooks/useStudents";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell,} from "recharts";
import { useMemo, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#14b8a6", "#f59e0b"];
function AutoSizer({ height = 320, children }) {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0].contentRect;
      const w = Math.floor(rect.width);
      const h = Math.floor(rect.height) || height;
      if (w > 0 && h > 0) setSize({ width: w, height: h });
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, [height]);

  return (
    <div ref={ref} className="w-full h-[320px] min-h-[300px] min-w-0"> {size.width > 0 && size.height > 0 ? children(size) : <div className="w-full h-full animate-pulse rounded-xl bg-gray-200/50 dark:bg-slate-800/50" />} </div>
  );
}

export default function Analysis() {
  const { students = [] } = useStudents();
  const courseData = useMemo(() => {
    const map = {};
    students.forEach((s) => {
      map[s.course] = (map[s.course] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [students]);

  const ageData = useMemo(() => {
    const groups = { "18-20": 0, "21-23": 0, "24-26": 0, "27+": 0 };
    students.forEach((s) => {
      if (s.age <= 20) groups["18-20"]++;
      else if (s.age <= 23) groups["21-23"]++;
      else if (s.age <= 26) groups["24-26"]++;
      else groups["27+"]++;
    });
    return Object.entries(groups).map(([name, count]) => ({ name, count }));
  }, [students]);

  const total = students.length;
  const avgAge =total > 0 ? (students.reduce((sum, s) => sum + s.age, 0) / total).toFixed(1) : 0;
  const totalCourses = new Set(students.map((s) => s.course)).size;
  const totalGrades = new Set(students.map((s) => s.grade)).size;
  const colorMap = {
    indigo: "from-indigo-500/20 to-indigo-600/10",
    purple: "from-purple-500/20 to-purple-600/10",
    pink: "from-pink-500/20 to-pink-600/10",
    teal: "from-teal-500/20 to-teal-600/10",
  };

  function Card({ title, value, color }) {
    return (
      <motion.div whileHover={{ y: -5 }} className={`p-5 rounded-2xl shadow-xl backdrop-blur-xl border border-white/10 bg-gradient-to-br ${colorMap[color]}`} >
        <p className="text-sm text-gray-400">{title}</p>
        <h2 className="text-3xl font-bold mt-2">{value}</h2>
      </motion.div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
      <div>
        <h1 className="text-4xl font-bold tracking-tight"> Analytics Dashboard </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2"> Real-time insights of your student system </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <Card title="Total Students" value={total} color="indigo" />
        <Card title="Courses" value={totalCourses} color="purple" />
        <Card title="Avg Age" value={avgAge} color="pink" />
        <Card title="Grades" value={totalGrades} color="teal" />
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div className="p-6 rounded-2xl backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 shadow-xl min-w-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} >
          <h2 className="text-xl font-semibold mb-4"> Students perCourse </h2>

          <AutoSizer>
            {({ width, height }) => (
              <ResponsiveContainer width={width} height={height}>
                <PieChart>
                  <Pie data={courseData} dataKey="value" innerRadius={50} outerRadius={100} paddingAngle={5} >
                    {courseData.map((_, i) => ( <Cell key={i} fill={COLORS[i % COLORS.length]} /> ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            )}
          </AutoSizer>
        </motion.div>

        <motion.div className="p-6 rounded-2xl backdrop-blur-xl bg-white/60 dark:bg-slate-900/60 shadow-xl min-w-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} >
          <h2 className="text-xl font-semibold mb-4"> Age Distribution </h2>

          <AutoSizer>
            {({ width, height }) => (
              <ResponsiveContainer width={width} height={height}>
                <BarChart data={ageData}>
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip />
                  <Bar dataKey="count" radius={[10, 10, 0, 0]} fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </AutoSizer>
        </motion.div>
      </div>

      {total === 0 && (
        <div className="text-center py-20 text-gray-400"> No student data available </div>
      )}
    </div>
  );
}