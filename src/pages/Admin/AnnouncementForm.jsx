import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api/axios";
import "./Style.css";

export default function AnnouncementForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const editingId = id || null;

  const [form, setForm] = useState({
    title: "",
    body: "",
    date: new Date().toISOString().slice(0, 10),
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (editingId) {
          const res = await api.get(`/announcements/${editingId}`);
          setForm({
            title: res.data.title,
            body: res.data.body,
            date: res.data.date,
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

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/announcements/${editingId}`, {
          ...form,
          id: Number(editingId),
        });
      } else {
        await api.post("/announcements", form);
      }
      navigate("/admin/announcements");
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="announcement-page">
      <div className="page-header">
        <h2>{editingId ? "Edit Announcement" : "Add Announcement"}</h2>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Announcement Title</label>
            <input
              name="title"
              placeholder="Enter announcement title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="body"
              placeholder="Write your announcement message here..."
              rows={5}
              value={form.body}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
            <span className="form-hint">When should this announcement be published?</span>
          </div>

          <div className="form-actions">
            <button className="btn primary" type="submit">
              {editingId ? "Update Announcement" : "Publish Announcement"}
            </button>
            <button
              className="btn secondary"
              type="button"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
