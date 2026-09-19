import { useEffect, useState } from 'react';
import { getEnrollments } from '../services/enrollmentService';

export default function EnrollmentTable() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEnrollments = async () => {
      try {
        const data = await getEnrollments();
        setEnrollments(data);
      } catch (error) {
        console.error("Error al cargar matrículas:", error.message);
      } finally {
        setLoading(false);
      }
    };

    loadEnrollments();
  }, []);

  if (loading) return <p className="p-4">Cargando matrículas...</p>;

  return (
    <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
      <table className="min-w-full border-collapse">
        <thead className="bg-slate-100 border-b">
          <tr>
            <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700">ID Matrícula</th>
            <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700">Estudiante</th>
            <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700">Curso</th>
            <th className="py-3 px-4 text-left text-sm font-semibold text-slate-700">Fecha</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {enrollments.length > 0 ? (
            enrollments.map((item) => (
              <tr key={item.id || item.enrollment_id} className="hover:bg-slate-50">
                <td className="py-3 px-4 text-sm text-slate-600">{item.id || item.enrollment_id}</td>
                <td className="py-3 px-4 text-sm text-slate-800 font-medium">{item.estudiante?.nombre || item.student_id}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{item.curso?.nombre || item.course_id}</td>
                <td className="py-3 px-4 text-sm text-slate-600">{item.created_at ? new Date(item.created_at).toLocaleDateString() : 'N/A'}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="py-4 text-center text-slate-500 text-sm">
                No hay matrículas registradas.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}