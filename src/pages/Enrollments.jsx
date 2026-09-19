import Nav from "../components/Nav";
import Header from "../components/Header";
import EnrollmentTable from "../components/EnrollmentTable";

export default function Enrollments() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <header>
        <Nav />
        <Header 
          title="Matrículas"
          description="Manage your school enrollments"
          txtButton="Nueva matrícula"
        />
      </header>
      <main className="flex-1 p-4">
        <EnrollmentTable />
      </main>
    </div>
  );
}