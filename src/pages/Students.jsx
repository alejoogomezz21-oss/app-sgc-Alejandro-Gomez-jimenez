import { useEffect, useState } from "react";
import Header from "../components/Header";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/forms/StudentForm"; // Ajusta la ruta según donde hayas guardado el formulario
import { getStudents, createStudent } from "../services/studentService";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false); // Estado para el despliegue del modal

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data || []);
    } catch (error) {
      console.error("Error al obtener estudiantes:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    async function loadInitialData() {
      try {
        setLoading(true);
        const data = await getStudents();
        setStudents(data || []);
      } catch (error) {
        console.error("Error al obtener estudiantes:", error.message);
      } finally {
        setLoading(false);
      }
    }

    loadInitialData();
  }, []);

  const handleSaveStudent = async (formData) => {
    try {
      await createStudent(formData);
      await fetchStudents(); 
      setIsModalOpen(false); 
    } catch (error) {
      console.error("Error al guardar estudiante:", error.message);
    }
  };

  const handleEdit = (student) => {
    console.log("Editar estudiante:", student);
  };

  const handleDelete = (id) => {
    console.log("Eliminar estudiante con ID:", id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header>
        {/* Usamos un div con onClick para que al presionar el botón del Header se abra el formulario */}
        <div onClick={() => setIsModalOpen(true)}>
          <Header 
            title="Students"
            description="Manage your students"
            txtButton="Nuevo estudiante"
          />
        </div>
      </header>
      
      <main className="flex-1 p-6">
        {loading ? (
          <p className="text-gray-500">Cargando estudiantes...</p>
        ) : (
          <StudentTable 
            students={students} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        )}
      </main>

      {/* Despliegue condicional del formulario modal */}
      {isModalOpen && (
        <StudentForm 
          onSave={handleSaveStudent} 
          onClose={() => setIsModalOpen(false)} 
        />
      )}
    </div>
  );
}

export default Students;