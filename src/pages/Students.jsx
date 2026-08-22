import Nav from "../components/Nav"
import Header from "../components/Header"

function Students(){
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
          <main className="flex-1 p-4">
            <h2>Students</h2>
          </main>
        </div>
    )
   
}
 
export default Students