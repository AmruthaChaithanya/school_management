import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const res = await api.get("/announcements");
      setAnnouncements(res.data);
    } catch (err) {
      console.error("Fetch failed", err);
    } finally {
      setLoading(false);
      setHasLoaded(true);
    }
  };

  const openAdd = () => navigate("/admin/announcements/new");
  const openEdit = (a) => navigate(`/admin/announcements/${a.id}/edit`);

  const deleteAnnouncement = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    await api.delete(`/announcements/${id}`);
    setAnnouncements(announcements.filter(a => a.id !== id));
  };

  const isNew = (date) =>
    (new Date() - new Date(date)) / (1000 * 60 * 60 * 24) <= 3;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString();

  return (
    <div className="students-page">
      <div className="page-header">
        <h2>Announcements</h2>
        <button className="btn primary" onClick={openAdd}>
          + Add Announcement
        </button>
      </div>

      {loading && <p>Loading announcements...</p>}

      {!loading && hasLoaded && announcements.length === 0 && (
        <p>No announcements found</p>
      )}

      {!loading && announcements.map(a => (
        <div key={a.id} className="class-card">
          <div className="class-header">
            <div>
              <h3>{a.title}</h3>
              {isNew(a.date) && <span className="badge new">NEW</span>}
            </div>

            <div className="actions">
              <button className="edit" onClick={() => openEdit(a)}>Edit</button>
              <button className="delete" onClick={() => deleteAnnouncement(a.id)}>Delete</button>
            </div>
          </div>

          <small>Published on {formatDate(a.date)}</small>
          <p className="announcement-body">{a.body}</p>
        </div>
      ))}
    </div>
  );
}
