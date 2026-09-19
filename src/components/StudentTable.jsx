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
    {students.map((student) => (
        <tr key={student.id} className="border-t">
            <td className="p-4">{student.id}</td>
            <td className="p-4">{student.firstName}</td>
            <td className="p-4">{student.lastName}</td>
            <td className="p-4">{student.email}</td>
            <td className="p-4">
                <button
                    onClick={() => onEdit(student)}
                    className="text-blue-600 cursor-pointer mr-3"
                >
                    Edit
                </button>
                <button
                    onClick={() => onDelete(student.id)}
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