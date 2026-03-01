import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

export default function ClassForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const editingId = id || null;

  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({ name: "", teacherId: "", studentIds: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [studentsRes, teachersRes] = await Promise.all([api.get("/students"), api.get("/teachers")]);
        setStudents(studentsRes.data);
        setTeachers(teachersRes.data);
        if (editingId) {
          const res = await api.get(`/classes/${editingId}`);
          const cls = res.data;
          const teacher = teachersRes.data.find(t => t.classId === cls.id);
          const classStudents = studentsRes.data.filter(s => s.classId === cls.id).map(s => s.id);
          setForm({ name: cls.name || "", teacherId: teacher ? teacher.id : "", studentIds: classStudents });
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

  const toggleStudent = (idVal) => setForm(prev => ({ ...prev, studentIds: prev.studentIds.includes(idVal) ? prev.studentIds.filter(s => s !== idVal) : [...prev.studentIds, idVal] }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let classId = editingId;
      if (editingId) {
        const res = await api.put(`/classes/${editingId}`, { id: Number(editingId), name: form.name });
      } else {
        const res = await api.post('/classes', { name: form.name });
        classId = res.data.id;
      }

      const teachersAll = await api.get('/teachers');
      const studentsAll = await api.get('/students');

      teachersAll.data
        .filter(t => t.classId === classId && t.id !== Number(form.teacherId))
        .forEach(async t => {
          await api.put(`/teachers/${t.id}`, { ...t, classId: null });
        });

      if (form.teacherId) {
        const teacher = teachersAll.data.find(t => t.id === Number(form.teacherId));
        await api.put(`/teachers/${teacher.id}`, { ...teacher, classId });
      }

      studentsAll.data
        .filter(s => s.classId === classId && !form.studentIds.includes(s.id))
        .forEach(async s => {
          await api.put(`/students/${s.id}`, { ...s, classId: null });
        });

      form.studentIds.forEach(async idd => {
        const student = studentsAll.data.find(s => s.id === idd);
        await api.put(`/students/${idd}`, { ...student, classId });
      });

      navigate('/admin/classes');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="students-page">
      <div className="page-header">
        <h2>{editingId ? 'Edit Class' : 'Add Class'}</h2>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Class Name</label>
            <input 
              name="name" 
              placeholder="e.g., Class A, Grade 9" 
              value={form.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Assign Class Teacher</label>
            <select name="teacherId" value={form.teacherId} onChange={handleChange}>
              <option value="">Select a teacher</option>
              {teachers.map(t => (
                <option key={t.id} value={t.id}>{t.name} ({t.subject})</option>
              ))}
            </select>
          </div>

          <div className="form-section">
            <h3>Assign Students to Class</h3>
            {students.length === 0 ? (
              <p className="form-hint">No students available. Please add students first.</p>
            ) : (
              <div className="checkbox-group">
                {students.map(s => (
                  <div key={s.id} className="checkbox-item">
                    <input 
                      type="checkbox" 
                      id={`student-${s.id}`}
                      checked={form.studentIds.includes(s.id)} 
                      onChange={() => toggleStudent(s.id)} 
                    />
                    <label htmlFor={`student-${s.id}`}>
                      {s.name} <span className="form-hint">(Reg: {s.registerNum})</span>
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="btn primary">{editingId ? 'Update Class' : 'Save Class'}</button>
            <button type="button" className="btn secondary" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
