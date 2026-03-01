import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

const DAYS = ["Mon", "Tue", "Wed", "Thurs", "Fri"];

export default function Timetable() {
  const [timetables, setTimetables] = useState([]);
  const [classes, setClasses] = useState([]);

  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);
  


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


  const navigate = useNavigate();

  const openAddModal = () => navigate('/admin/timetable/new');

  const openEditModal = (t) => navigate(`/admin/timetable/${t.id}/edit`);


  const deleteTimetable = async (id) => {
    if (!window.confirm("Delete this timetable?")) return;
    await api.delete(`/timetables/${id}`);
    setTimetables(timetables.filter(t => t.id !== id));
  };

  const getClassName = (id) =>
    classes.find(c => c.id === id)?.name || "—";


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

    </div>
  );
}
