import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  

  // ===============================
  // FETCH TEACHERS
  // ===============================
  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      const [teachersRes, classesRes] = await Promise.all([
        api.get("/teachers"),
        api.get("/classes")
      ]);

      setTeachers(teachersRes.data);
      setClasses(classesRes.data);
    } catch (err) {
      console.error("Fetch teachers failed", err);
    } finally {
      setLoading(false);
      setHasLoaded(true);
    }
  };

  const openAddModal = () => {
    navigate('/admin/teachers/new');
  };

  const openEditModal = (t) => {
    navigate(`/admin/teachers/${t.id}/edit`);
  };
  const navigate = useNavigate();

  // ===============================
  // DELETE
  // ===============================
  const deleteTeacher = async (id) => {
    if (!window.confirm("Delete this teacher?")) return;

    await api.delete(`/teachers/${id}`);
    setTeachers(teachers.filter(t => t.id !== id));
  };

  const getClassName = (id) =>
    classes.find(c => c.id === id)?.name || "—";

  // ===============================
  // UI
  // ===============================
  return (
    <div className="students-page teachers-page">
      <div className="page-header">
        <h2>Teacher Management</h2>
        <button className="btn primary" onClick={openAddModal}>
          + Add Teacher
        </button>
      </div>

      <div className="table-container">
        {loading && <p>Loading teachers...</p>}

        {!loading && hasLoaded && teachers.length === 0 && (
          <p>No teachers found</p>
        )}

        {!loading && teachers.length > 0 && (
          <table className="student-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone Number</th>
                <th>Subject</th>
                <th>Assigned Class</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map(t => (
                <tr key={t.id}>
                  <td>{t.name}</td>
                  <td>{t.phone}</td>
                  <td>{t.subject}</td>
                  <td>{getClassName(t.classId)}</td>
                  <td className="actions">
                    <button className="edit" onClick={() => openEditModal(t)}>
                      Edit
                    </button>
                    <button className="delete" onClick={() => deleteTeacher(t.id)}>
                      Delete
                    </button>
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
