import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import "./Style.css";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  console.log(classes);
  
  const [loading, setLoading] = useState(true);   // start true
  const [hasLoaded, setHasLoaded] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    registerNum: "",
    parent: "",
    age: "",
    classId: ""
  });

  // ===============================
  // FETCH DATA
  // ===============================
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

  // ===============================
  // FORM HANDLERS
  // ===============================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm({ name: "", registerNum: "", parent: "", age: "", classId: "" });
    setShowModal(true);
  };

  const openEditModal = (s) => {
    setEditingId(s.id);
    setForm({
      name: s.name,
      registerNum: s.registerNum,
      parent: s.parent,
      age: s.age,
      classId: s.classId
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  // ===============================
  // ADD / UPDATE
  // ===============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        const res = await api.put(`/students/${editingId}`, {
          ...form,
          id: editingId,
          registerNum: Number(form.registerNum),
          parent: ""(form.parent),
          age: Number(form.age),
          classId: Number(form.classId)
        });
        setStudents(students.map(s => s.id === editingId ? res.data : s));
      } else {
        const res = await api.post("/students", {
          ...form,
          registerNum: Number(form.registerNum),
          parent: ""(form.parent),
          age: Number(form.age),
          classId: Number(form.classId)
        });
        setStudents([res.data, ...students]);
      }
      closeModal();
    } catch (err) {
      console.error("Save failed", err);
    }
  };

  // ===============================
  // DELETE
  // ===============================
  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this student?")) return;

    await api.delete(`/students/${id}`);
    setStudents(students.filter(s => s.id !== id));
  };

  // ===============================
  // HELPERS
  // ===============================
  const getClassName = (id) =>
    classes.find(c => c.id === id)?.name || "—";

  // ===============================
  // UI
  // ===============================
  return (
    <div className="students-page">
      <div className="page-header">
        <h2>Student Management</h2>
        <button className="btn primary" onClick={openAddModal}>
          + Add Student
        </button>
      </div>

      <div className="table-container">
        {/* LIST */}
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

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingId ? "Edit Student" : "Add Student"}</h3>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="registerNum"
                placeholder="Register Number"
                value={form.registerNum}
                onChange={handleChange}
                required
              />

              <input
                name="parentname"
                placeholder="Name of Parent"
                value={form.parent}
                onChange={handleChange}
                required
              />

              <input
                name="age"
                type="number"
                placeholder="Age"
                value={form.age}
                onChange={handleChange}
                required
              />

              <select
                name="classId"
                value={form.classId}
                onChange={handleChange}
                required
              >
                <option value="">Select Class</option>
                {classes.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>

              <div className="modal-actions">
                <button type="submit" className="btn primary">
                  {editingId ? "Update" : "Save"}
                </button>
                <button type="button" onClick={closeModal}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
