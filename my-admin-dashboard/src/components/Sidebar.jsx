import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>
      <nav>
        <ul>
          <li><NavLink to="/">Dashboard</NavLink></li>
          <li><NavLink to="/products">Products</NavLink></li>
          <li><NavLink to="/employees">Employees</NavLink></li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;