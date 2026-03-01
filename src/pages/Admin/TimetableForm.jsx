import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

const DAYS = ["Mon", "Tue", "Wed", "Thurs", "Fri"];

export default function TimetableForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const editingId = id || null;

  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState({
    classId: "",
    entries: DAYS.map(day => ({ day, period: [{ class: 1, subject: "" }, { class: 2, subject: "" }, { class: 3, subject: "" }, { class: 4, subject: "" }] }))
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const classRes = await api.get('/classes');
        setClasses(classRes.data);
        if (editingId) {
          const res = await api.get(`/timetables/${editingId}`);
          setForm({ classId: res.data.classId, entries: res.data.entries });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [editingId]);

  const updateSubject = (dayIndex, periodIndex, value) => {
    const updated = [...form.entries];
    updated[dayIndex].period[periodIndex].subject = value;
    setForm({ ...form, entries: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/timetables/${editingId}`, { ...form, id: Number(editingId), classId: Number(form.classId) });
      } else {
        await api.post('/timetables', { ...form, classId: Number(form.classId) });
      }
      navigate('/admin/timetable');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="students-page">
      <div className="page-header">
        <h2>{editingId ? 'Edit Timetable' : 'Add Timetable'}</h2>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Class</label>
            <select 
              value={form.classId} 
              onChange={e => setForm({ ...form, classId: e.target.value })} 
              required
            >
              <option value="">Choose a class</option>
              {classes.map(c => (<option key={c.id} value={c.id}>{c.name}</option>))}
            </select>
          </div>

          <div className="form-section">
            <h3>Class Schedule</h3>
            <p className="form-hint">Add subjects for each period (1-4) for every day</p>
            
            {form.entries.map((entry, dayIndex) => (
              <div key={entry.day} className="form-group">
                <label>{entry.day}</label>
                <div className="period-grid">
                  {entry.period.map((p, periodIndex) => (
                    <input 
                      key={periodIndex} 
                      placeholder={`Per ${periodIndex + 1}`} 
                      value={p.subject} 
                      onChange={e => updateSubject(dayIndex, periodIndex, e.target.value)}
                      title={`Period ${periodIndex + 1} for ${entry.day}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="form-actions">
            <button className="btn primary" type="submit">{editingId ? 'Update Timetable' : 'Save Timetable'}</button>
            <button className="btn secondary" type="button" onClick={() => navigate(-1)}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
