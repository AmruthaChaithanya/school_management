import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

export default function ClassOverview() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [classRes, studentRes, teacherRes] = await Promise.all([
        api.get("/classes"),
        api.get("/students"),
        api.get("/teachers")
      ]);

      setClasses(classRes.data);
      setStudents(studentRes.data);
      setTeachers(teacherRes.data);
    } catch (err) {
      console.error("Failed to load classes", err);
    } finally {
      setLoading(false);
      setHasLoaded(true);
    }
  };

  const navigate = useNavigate();

  const openAddModal = () => navigate('/admin/classes/new');

  const openEditModal = (cls) => navigate(`/admin/classes/${cls.id}/edit`);

  const deleteClass = async (id) => {
    if (!window.confirm("Delete this class?")) return;

    await api.delete(`/classes/${id}`);

  
    students
      .filter(s => s.classId === id)
      .forEach(async s => {
        await api.put(`/students/${s.id}`, { ...s, classId: null });
      });

    teachers
      .filter(t => t.classId === id)
      .forEach(async t => {
        await api.put(`/teachers/${t.id}`, { ...t, classId: null });
      });

    setClasses(classes.filter(c => c.id !== id));
  };

  const getTeacherForClass = (classId) =>
    teachers.find(t => t.classId === classId);

  const getStudentsForClass = (classId) =>
    students.filter(s => s.classId === classId);

  return (
    <div className="students-page">
      <div className="page-header">
        <h2>Class Overview</h2>
        <button className="btn primary" onClick={openAddModal}>
          + Add Class
        </button>
      </div>

      {loading && <p>Loading classes...</p>}
      {!loading && hasLoaded && classes.length === 0 && <p>No classes found</p>}

      {!loading && classes.map(cls => {
        const teacher = getTeacherForClass(cls.id);
        const classStudents = getStudentsForClass(cls.id);

        return (
          <div key={cls.id} className="class-card">
            <div className="class-header">
              <h3>Class {cls.name}</h3>

              <p>
                <strong>Teacher:</strong>{" "}
                {teacher ? `${teacher.name} (${teacher.subject})` : "Not Assigned"}
              </p>

              <div className="actions">
                <button className="edit" onClick={() => openEditModal(cls)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteClass(cls.id)}>
                  Delete
                </button>
              </div>
            </div>

            <div className="student-section">
              <h4>Students ({classStudents.length})</h4>

              {classStudents.length === 0 ? (
                <p>No students in this class</p>
              ) : (
                <div className="table-container">
                  <table className="student-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Register No</th>
                        <th>Parent</th>
                        <th>Age</th>
                      </tr>
                    </thead>
                    <tbody>
                      {classStudents.map(s => (
                        <tr key={s.id}>
                          <td>{s.name}</td>
                          <td>{s.registerNum}</td>
                          <td>{s.parent}</td>
                          <td>{s.age}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
