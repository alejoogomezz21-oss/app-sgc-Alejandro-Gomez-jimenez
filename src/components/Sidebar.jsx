import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <nav>
      <ul>
        <li><NavLink to="/">Dashboard</NavLink></li>
        <li><NavLink to="/students">Students</NavLink></li>
        <li><NavLink to="/courses">Courses</NavLink></li>
        <li><NavLink to="/enrollments">Enrollments</NavLink></li>
      </ul>
    </nav>
  );
}

export default Sidebar;