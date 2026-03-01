import { NavLink } from "react-router-dom";
import { useState } from "react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <button className="sidebar-toggle" onClick={toggleSidebar} aria-label="Toggle sidebar">
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Sidebar Overlay for Mobile */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={closeSidebar}></div>
      )}

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h5 className="sidebar-title">Admin Panel</h5>
          <button className="sidebar-close" onClick={closeSidebar} aria-label="Close sidebar">
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/admin/students" className="nav-link" onClick={closeSidebar}>
            Students
          </NavLink>
          <NavLink to="/admin/teachers" className="nav-link" onClick={closeSidebar}>
            Teachers
          </NavLink>
          <NavLink to="/admin/classes" className="nav-link" onClick={closeSidebar}>
            Classes
          </NavLink>
          <NavLink to="/admin/timetable" className="nav-link" onClick={closeSidebar}>
            Timetable
          </NavLink>
          <NavLink to="/admin/attendance" className="nav-link" onClick={closeSidebar}>
            Attendance
          </NavLink>
          <NavLink to="/admin/exams" className="nav-link" onClick={closeSidebar}>
            Exams
          </NavLink>
          <NavLink to="/admin/announcements" className="nav-link" onClick={closeSidebar}>
            Announcements
          </NavLink>
          <NavLink to="/" className="nav-link" onClick={closeSidebar}>
            Log out
          </NavLink>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
