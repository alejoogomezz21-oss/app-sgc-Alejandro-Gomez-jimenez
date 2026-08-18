function StudentTable({ students, onEdit, onDelete }) {
    return (
        <table className="w-full bg-white rounded-xl shadow-md overflow-hidden">
            <thead className="bg-slate-100">
                <tr>
                    <th className="py-2 px-4 text-left">ID</th>
                    <th className="py-2 px-4 text-left">Nombre</th>
                    <th className="py-2 px-4 text-left">Apellido</th>
                    <th className="py-2 px-4 text-left">Correo</th>
                    <th className="py-2 px-4 text-left">Acciones</th>
                </tr>
                </thead>
            <tbody>
                {students.map((students) => (
                    <tr key={students.student_id} className="border-t">
                        <td className="p-4">{students.student_id}</td>
                        <td className="p-4">{students.first_name}</td>
                        <td className="p-4">{students.last_name}</td>
                        <td className="p-4">{students.email}</td>
                        <td className="p-4">
                            <button
                                onClick={() => onEdit(students)}
                                className="text-blue-600 cursor-pointer"
                            >
                                Edit
                            </button>
                            <button
                                onClick={() => onDelete(students.student_id)}
                                className="text-red-600 cursor-pointer"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default StudentTable;