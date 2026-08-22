import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';

function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen w-full bg-slate-100">
      <aside className="bg-blue-950 p-4 w-64 min-h-screen">
        <Sidebar />
      </aside>
      
      <div className="flex flex-col flex-1 min-h-screen justify-between">
        <main className="p-6">
          {children}
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;