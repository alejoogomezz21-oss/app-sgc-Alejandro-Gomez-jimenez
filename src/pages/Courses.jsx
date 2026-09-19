import { useState, useEffect } from 'react';
import Nav from "../components/Nav";
import Header from "../components/Header";
import CourseTable from "../components/CourseTable";
import { getCourses, createCourse } from "../services/courseService";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Estado con los nombres exactos de las columnas de tu tabla en Supabase
  const [form, setForm] = useState({ 
    course_name: "", 
    course_description: "" 
  });

  // Cargar cursos al iniciar la vista
  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data || []);
      } catch (error) {
        console.error("Error al cargar cursos:", error.message);
      }
    }
    loadCourses();
  }, []);

  // Función para guardar el curso nuevo
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCourse(form);
      setIsModalOpen(false);
      setForm({ course_name: "", course_description: "" });
      
      // Recargamos la lista para que aparezca en la tabla de inmediato
      const data = await getCourses();
      setCourses(data || []);
    } catch (error) {
      console.error("Error al guardar curso:", error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header>
        <Nav />
        {/* Al hacer clic en el Header / botón superior se abre el modal */}
        <div onClick={() => setIsModalOpen(true)} style={{ cursor: 'pointer' }}>
          <Header 
            title="Courses"
            description="Manage your courses"
            txtButton="Nuevo curso"
          />
        </div>
      </header>

      <main className="flex-1 p-4">
        <CourseTable courses={courses} />
      </main>

      {/* Modal del formulario */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg w-96 space-y-4">
            <h3 className="text-xl font-bold text-slate-800">Registrar Nuevo Curso</h3>
            
            <div>
              <label className="block text-sm font-medium text-slate-700">Nombre del curso</label>
              <input 
                type="text"
                className="w-full border border-slate-300 rounded p-2 mt-1 outline-none focus:ring-2 focus:ring-purple-600"
                value={form.course_name}
                onChange={(e) => setForm({ ...form, course_name: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Descripción</label>
              <input 
                type="text"
                className="w-full border border-slate-300 rounded p-2 mt-1 outline-none focus:ring-2 focus:ring-purple-600"
                value={form.course_description}
                onChange={(e) => setForm({ ...form, course_description: e.target.value })}
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button 
                type="button" 
                onClick={() => setIsModalOpen(false)} 
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Cancelar
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition"
              >
                Guardar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Courses;