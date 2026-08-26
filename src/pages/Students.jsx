import { useEffect, useState } from "react";
import Nav from "../components/Nav";
import Header from "../components/Header";
import StudentTable from "../components/StudentTable";
import { getStudents } from "../services/studentService";

function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const data = await getStudents();
        setStudents(data);
      } catch (error) {
        console.error("Error al obtener estudiantes:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleEdit = (student) => {
    console.log("Editar estudiante:", student);
  };

  const handleDelete = (id) => {
    console.log("Eliminar estudiante con ID:", id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header>
        <Nav />
        <Header 
          title="Students"
          description="Manage your students"
          txtButton="Nuevo estudiante"
        />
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
    </div>
  );
}

export default Students;