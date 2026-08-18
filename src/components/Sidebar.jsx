import { NavLink } from 'react-router-dom';
import './Sidebar.css'; // Asegúrate de que la ruta a tu CSS sea correcta (según tu captura, Sidebar.css está en la misma carpeta components o ajusta la ruta)

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>App-SGC</h2>
        <span>Gestión Escolar</span>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/students" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span>Estudiantes</span>
        </NavLink>

        <NavLink to="/courses" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span>Cursos</span>
        </NavLink>

        <NavLink to="/enrollments" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
          <span>Matrículas</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;