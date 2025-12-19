import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import "./Style.css";

const DAYS = ["Mon", "Tue", "Wed", "Thurs", "Fri"];

export default function Timetable() {
  const [timetables, setTimetables] = useState([]);
  const [classes, setClasses] = useState([]);

  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    classId: "",
    entries: DAYS.map(day => ({
      day,
      period: [
        { class: 1, subject: "" },
        { class: 2, subject: "" },
        { class: 3, subject: "" },
        { class: 4, subject: "" }
      ]
    }))
  });

  // ===============================
  // FETCH DATA
  // ===============================
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [ttRes, classRes] = await Promise.all([
        api.get("/timetables"),
        api.get("/classes")
      ]);
      setTimetables(ttRes.data);
      setClasses(classRes.data);
    } catch (err) {
      console.error("Fetch timetable failed", err);
    } finally {
      setLoading(false);
      setHasLoaded(true);
    }
  };

  // ===============================
  // MODAL HANDLERS
  // ===============================
  const openAddModal = () => {
    setEditingId(null);
    setForm({
      classId: "",
      entries: DAYS.map(day => ({
        day,
        period: [
          { class: 1, subject: "" },
          { class: 2, subject: "" },
          { class: 3, subject: "" },
          { class: 4, subject: "" }
        ]
      }))
    });
    setShowModal(true);
  };

  const openEditModal = (t) => {
    setEditingId(t.id);
    setForm({
      classId: t.classId,
      entries: t.entries
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  // ===============================
  // FORM CHANGE
  // ===============================
  const updateSubject = (dayIndex, periodIndex, value) => {
    const updated = [...form.entries];
    updated[dayIndex].period[periodIndex].subject = value;
    setForm({ ...form, entries: updated });
  };

  // ===============================
  // ADD / UPDATE
  // ===============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        const res = await api.put(`/timetables/${editingId}`, {
          ...form,
          id: editingId,
          classId: Number(form.classId)
        });
        setTimetables(
          timetables.map(t => t.id === editingId ? res.data : t)
        );
      } else {
        const res = await api.post("/timetables", {
          ...form,
          classId: Number(form.classId)
        });
        setTimetables([res.data, ...timetables]);
      }
      closeModal();
    } catch (err) {
      console.error("Save timetable failed", err);
    }
  };

  // ===============================
  // DELETE
  // ===============================
  const deleteTimetable = async (id) => {
    if (!window.confirm("Delete this timetable?")) return;
    await api.delete(`/timetables/${id}`);
    setTimetables(timetables.filter(t => t.id !== id));
  };

  const getClassName = (id) =>
    classes.find(c => c.id === id)?.name || "—";

  // ===============================
  // UI
  // ===============================
  return (
    <div className="students-page">
      <div className="page-header">
        <h2>Timetable Management</h2>
        <button className="btn primary" onClick={openAddModal}>
          + Add Timetable
        </button>
      </div>

      {loading && <p>Loading timetables...</p>}

      {!loading && hasLoaded && timetables.length === 0 && (
        <p>No timetables found</p>
      )}

      {!loading && timetables.map(t => (
        <div key={t.id} className="class-card">
          <div className="class-header">
            <h3>Class {getClassName(t.classId)}</h3>
            <div className="actions">
              <button className="edit" onClick={() => openEditModal(t)}>
                Edit
              </button>
              <button className="delete" onClick={() => deleteTimetable(t.id)}>
                Delete
              </button>
            </div>
          </div>

          <table className="student-table">
            <thead>
              <tr>
                <th>Day</th>
                <th>P1</th>
                <th>P2</th>
                <th>P3</th>
                <th>P4</th>
              </tr>
            </thead>
            <tbody>
              {t.entries.map((e, i) => (
                <tr key={i}>
                  <td>{e.day}</td>
                  {e.period.map((p, j) => (
                    <td key={j}>{p.subject}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal large">
            <h3>{editingId ? "Edit Timetable" : "Add Timetable"}</h3>

            <form onSubmit={handleSubmit}>
              <select
                value={form.classId}
                onChange={e => setForm({ ...form, classId: e.target.value })}
                required
              >
                <option value="">Select Class</option>
                {classes.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>

              {form.entries.map((entry, dayIndex) => (
                <div key={entry.day}>
                  <h4>{entry.day}</h4>
                  <div className="period-grid">
                    {entry.period.map((p, periodIndex) => (
                      <input
                        key={periodIndex}
                        placeholder={`Period ${periodIndex + 1}`}
                        value={p.subject}
                        onChange={e =>
                          updateSubject(dayIndex, periodIndex, e.target.value)
                        }
                      />
                    ))}
                  </div>
                </div>
              ))}

              <div className="modal-actions">
                <button className="btn primary" type="submit">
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
