import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);  
  const [hasLoaded, setHasLoaded] = useState(false);


  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [studentsRes, classesRes] = await Promise.all([
        api.get("/students"),
        api.get("/classes")
      ]);

      setStudents(studentsRes.data);
      setClasses(classesRes.data);
    } catch (err) {
      console.error("Fetch failed", err);
    } finally {
      setLoading(false);
      setHasLoaded(true);
    }
  };

  const openAddModal = () => {
    navigate('/admin/students/new');
  };
  const navigate = useNavigate();

  const openEditModal = (s) => {
    navigate(`/admin/students/${s.id}/edit`);
  };


  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    await api.delete(`/students/${id}`);
    setStudents(students.filter(s => s.id !== id));
  };


  const getClassName = (id) =>
    classes.find(c => c.id === id)?.name || "—";


  return (
    <div className="students-page">
      <div className="page-header">
        <h2>Student Management</h2>
        <button className="btn primary" onClick={openAddModal}>
          + Add Student
        </button>
      </div>

      <div className="table-container">
        {loading && <p>Loading students...</p>}

        {!loading && hasLoaded && students.length === 0 && (
          <p>No students found</p>
        )}

        {!loading && students.length > 0 && (
          <table className="student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Register Number</th>
              <th>Parent Name</th>
              <th>Age</th>
              <th>Class</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.registerNum}</td>
                <td>{s.parent}</td>
                <td>{s.age}</td>
                <td>{getClassName(s.classId)}</td>
                <td className="actions">
                  <button className="edit" onClick={() => openEditModal(s)}>Edit</button>
                  <button className="delete" onClick={() => deleteStudent(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        )}
      </div>

    </div>
  );
}
