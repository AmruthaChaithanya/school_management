import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import "./Style.css";

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phoneNum: "",
    subject: "",
    classId: ""
  });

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

  // ===============================
  // FORM HANDLERS
  // ===============================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setEditingId(null);
    setForm({ name: "", subject: "", phoneNum: "", classId: "" });
    setShowModal(true);
  };

  const openEditModal = (t) => {
    setEditingId(t.id);
    setForm({
      name: t.name,
      subject: t.subject,
      phoneNum: t.phoneNum,
      classId: t.classId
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
        const res = await api.put(`/teachers/${editingId}`, {
          ...form,
          id: editingId,
          phoneNum: Number(form.phoneNum),
          classId: Number(form.classId)
        });
        setTeachers(teachers.map(t => t.id === editingId ? res.data : t));
      } else {
        const res = await api.post("/teachers",{
          ...form,
          phoneNum: Number(form.phoneNum),
          classId: Number(form.classId)
        });
        setTeachers([res.data, ...teachers]);
      }
      closeModal();
    } catch (err) {
      console.error("Save teacher failed", err);
    }
  };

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

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingId ? "Edit Teacher" : "Add Teacher"}</h3>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Teacher Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phoneNum}
                onChange={handleChange}
                required
              />

              <input
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
              />

              <select
                name="classId"
                value={form.classId}
                onChange={handleChange}
                required
              ><option value="">Select Class</option>
                {classes.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}</select>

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
