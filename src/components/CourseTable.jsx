import { useEffect, useState } from 'react';
import { getCourses } from '../services/courseService';

export default function CourseTable() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (error) {
        console.error("Error al cargar cursos:", error.message);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  if (loading) return <p className="p-4">Cargando cursos...</p>;

  return (
    <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
      <table className="min-w-full border-collapse">
        <thead className="bg-slate-100 border-b">
          <tr>
            <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700">ID</th>
            <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700">Nombre</th>
            <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700">Descripción</th>
            <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700">Código</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {courses.map((course) => (
            <tr key={course.course_id} className="hover:bg-slate-50">
              <td className="py-3 px-4 text-sm text-slate-600">{course.course_id}</td>
              <td className="py-3 px-4 text-sm text-slate-800 font-medium">{course.course_name}</td>
              <td className="py-3 px-4 text-sm text-slate-600">{course.course_description}</td>
              <td className="py-3 px-4 text-sm text-slate-600">{course.course_code || 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}