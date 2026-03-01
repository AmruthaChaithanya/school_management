import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

export default function StudentForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const editingId = id || null;

  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({
    name: "",
    registerNum: "",
    parent: "",
    age: "",
    classId: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const classesRes = await api.get("/classes");
        setClasses(classesRes.data);
        if (editingId) {
          const studentRes = await api.get(`/students/${editingId}`);
          setForm({
            name: studentRes.data.name || "",
            registerNum: studentRes.data.registerNum || "",
            parent: studentRes.data.parent || "",
            age: studentRes.data.age || "",
            classId: studentRes.data.classId || ""
          });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [editingId]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const res = await api.put(`/students/${editingId}`, {
          ...form,
          id: Number(editingId),
          registerNum: Number(form.registerNum),
          age: Number(form.age),
          classId: form.classId ? Number(form.classId) : null
        });
      } else {
        await api.post("/students", {
          ...form,
          registerNum: Number(form.registerNum),
          age: Number(form.age),
          classId: form.classId ? Number(form.classId) : null
        });
      }
      navigate("/admin/students");
    } catch (err) {
      console.error("Save failed", err);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="students-page">
      <div className="page-header">
        <h2>{editingId ? "Edit Student" : "Add Student"}</h2>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Student Name</label>
            <input 
              name="name" 
              placeholder="Enter student full name" 
              value={form.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Register Number</label>
            <input 
              name="registerNum" 
              placeholder="e.g., STU001" 
              value={form.registerNum} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Parent/Guardian Name</label>
            <input 
              name="parent" 
              placeholder="Enter parent or guardian name" 
              value={form.parent} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input 
              name="age" 
              type="number" 
              placeholder="Enter age" 
              value={form.age} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Assign Class</label>
            <select name="classId" value={form.classId} onChange={handleChange}>
              <option value="">Select a class</option>
              {classes.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary">{editingId ? "Update Student" : "Save Student"}</button>
            <button type="button" className="btn secondary" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
