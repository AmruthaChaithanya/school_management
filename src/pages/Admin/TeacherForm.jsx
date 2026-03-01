import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

export default function TeacherForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const editingId = id ? Number(id) : null;

  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "",
    classId: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load classes
        const classesRes = await api.get("/classes");
        setClasses(classesRes.data);

        // Load teacher if editing
        if (editingId) {
          const teacherRes = await api.get(`/teachers/${editingId}`);
          setForm({
            name: teacherRes.data.name || "",
            phone: teacherRes.data.phone || "",
            subject: teacherRes.data.subject || "",
            classId: teacherRes.data.classId || ""
          });
        }
      } catch (err) {
        console.error("Failed to load teacher data", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [editingId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      phone: Number(form.phone),
      subject: form.subject,
      classId: form.classId ? Number(form.classId) : null
    };

    try {
      if (editingId) {
        await api.put(`/teachers/${editingId}`, {
          ...payload,
          id: editingId
        });
      } else {
        await api.post("/teachers", payload);
      }

      navigate("/admin/teachers");
    } catch (err) {
      console.error("Save failed", err);
    }
  };

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="students-page teachers-page">
      <div className="page-header">
        <h2>{editingId ? "Edit Teacher" : "Add Teacher"}</h2>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Teacher Name</label>
            <input
              name="name"
              placeholder="Enter teacher full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              name="phone"
              placeholder="e.g., 03001234567"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input
              name="subject"
              placeholder="e.g., Mathematics, English"
              value={form.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Assign Class (Optional)</label>
            <select name="classId" value={form.classId} onChange={handleChange}>
              <option value="">Select a class</option>
              {classes.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary">
              {editingId ? "Update Teacher" : "Save Teacher"}
            </button>
            <button type="button" className="btn secondary" onClick={() => navigate(-1)}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
