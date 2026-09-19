import { useState, useEffect } from "react";
import Nav from "../components/Nav";
import Header from "../components/Header";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/forms/StudentForm";
import { getStudents, deleteStudent, updateStudent, createStudent } from "../services/studentBdService";

export default function Students() {
  const [students, setStudents] = useState([]);
  
  // Estados para el Modal y Edición
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // Declaramos y ejecutamos el fetch adentro del useEffect para cumplir con el compilador de React
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data || []);
      } catch (error) {
        console.error("Error al obtener estudiantes:", error.message);
      }
    };

    fetchStudents();
  }, []);

const handleDelete = async (id) => {
  try {
    // Si por alguna razón entra un objeto o un evento, extraemos el id o usamos el valor directo
    const cleanId = (typeof id === 'object' && id !== null) ? (id.id || id.target) : id;
    
    await deleteStudent(cleanId);
    setStudents(students.filter(student => student.id !== cleanId));
  } catch (error) {
    console.error("Error al eliminar:", error);
  }
}
  const handleOpenEdit = (student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
    
  };

  const handleOpenCreate = () => {
    setEditingStudent(null);
    setIsModalOpen(true);
  };

  const handleSaveStudent = async (studentData) => {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, studentData);
      } else {
        await createStudent(studentData);
      }
      setIsModalOpen(false);
      setEditingStudent(null);
      
      // Recargamos la lista
      const data = await getStudents();
      setStudents(data || []);
    } catch (error) {
      console.error("Error al guardar el estudiante:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header>
        <Nav />
        <Header 
  title="Students"
  description="Manage your students"
  txtButton="Nuevo estudiante"
  onButtonClick={handleOpenCreate}  /* <-- ¡Agrega esta línea aquí! */
/>
      </header>
      <main className="flex-1 p-4">
        <StudentTable 
          students={students} 
          onDelete={handleDelete} 
          onEdit={handleOpenEdit}
        />

        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl">
              <h3 className="text-xl font-bold mb-4">
                {editingStudent ? "Editar Estudiante" : "Nuevo Estudiante"}
              </h3>
              
              <StudentForm 
        initialData={editingStudent} 
        onSave={handleSaveStudent} 
        onClose={() => {
          setIsModalOpen(false);
          setEditingStudent(null);
        }}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}