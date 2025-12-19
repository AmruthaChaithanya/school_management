import { Link } from "react-router-dom";


export default function Sidebar() {
	return (
		<aside className="sidebar">
			<h2 className="sidebar-title">Admin Panel</h2>
			<nav className="sidebar-nav">
				<Link className="nav-link" to="/students">Students</Link>
				<Link className="nav-link" to="/teachers">Teachers</Link>
				<Link className="nav-link" to="/classes">Classes</Link>
				<Link className="nav-link" to="/timetable">Timetable</Link>
				<Link className="nav-link" to="/attendance">Attendance</Link>
				<Link className="nav-link" to="/exams">Exam Results</Link>
				<Link className="nav-link" to="/announcements">Announcements</Link>
			</nav>
		</aside>
	);
}