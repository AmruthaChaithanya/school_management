// import { useEffect, useState } from "react";
// import { api } from "../api/axios";
// import "./Style.css";

// export default function Announcements() {
//   const [announcements, setAnnouncements] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [hasLoaded, setHasLoaded] = useState(false);

//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState(null);

//   const [form, setForm] = useState({
//     title: "",
//     body: ""
//   });

//   // ===============================
//   // FETCH ANNOUNCEMENTS
//   // ===============================
//   useEffect(() => {
//     fetchAnnouncements();
//   }, []);

//   const fetchAnnouncements = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/announcements");
//       setAnnouncements(res.data);
//     } catch (err) {
//       console.error("Fetch announcements failed", err);
//     } finally {
//       setLoading(false);
//       setHasLoaded(true);
//     }
//   };

//   // ===============================
//   // MODAL HANDLERS
//   // ===============================
//   const openAddModal = () => {
//     setEditingId(null);
//     setForm({ title: "", body: "" });
//     setShowModal(true);
//   };

//   const openEditModal = (a) => {
//     setEditingId(a.id);
//     setForm({
//       title: a.title,
//       body: a.body
//     });
//     setShowModal(true);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setEditingId(null);
//   };

//   // ===============================
//   // FORM CHANGE
//   // ===============================
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // ===============================
//   // ADD / UPDATE
//   // ===============================
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (editingId) {
//         const res = await api.put(`/announcements/${editingId}`, {
//           ...form,
//           id: editingId
//         });
//         setAnnouncements(
//           announcements.map(a => a.id === editingId ? res.data : a)
//         );
//       } else {
//         const res = await api.post("/announcements", form);
//         setAnnouncements([res.data, ...announcements]);
//       }
//       closeModal();
//     } catch (err) {
//       console.error("Save announcement failed", err);
//     }
//   };

//   // ===============================
//   // DELETE
//   // ===============================
//   const deleteAnnouncement = async (id) => {
//     if (!window.confirm("Delete this announcement?")) return;
//     await api.delete(`/announcements/${id}`);
//     setAnnouncements(announcements.filter(a => a.id !== id));
//   };

//   // ===============================
//   // UI
//   // ===============================
//   return (
//     <div className="students-page">
//       <div className="page-header">
//         <h2>Announcements</h2>
//         <button className="btn primary" onClick={openAddModal}>
//           + Add Announcement
//         </button>
//       </div>

//       {loading && <p>Loading announcements...</p>}

//       {!loading && hasLoaded && announcements.length === 0 && (
//         <p>No announcements found</p>
//       )}

//       {!loading && announcements.map(a => (
//         <div key={a.id} className="class-card">
//           <div className="class-header">
//             <h3>{a.title}</h3>
//             <div className="actions">
//               <button className="edit" onClick={() => openEditModal(a)}>
//                 Edit
//               </button>
//               <button className="delete" onClick={() => deleteAnnouncement(a.id)}>
//                 Delete
//               </button>
//             </div>
//           </div>

//           <p className="announcement-body">{a.body}</p>
//         </div>
//       ))}

//       {/* MODAL */}
//       {showModal && (
//         <div className="modal-overlay">
//           <div className="modal">
//             <h3>{editingId ? "Edit Announcement" : "Add Announcement"}</h3>

//             <form onSubmit={handleSubmit}>
//               <input
//                 name="title"
//                 placeholder="Announcement Title"
//                 value={form.title}
//                 onChange={handleChange}
//                 required
//               />

//               <textarea
//                 name="body"
//                 placeholder="Announcement Message"
//                 value={form.body}
//                 onChange={handleChange}
//                 rows={4}
//                 required
//               />

//               <div className="modal-actions">
//                 <button type="submit" className="btn primary">
//                   {editingId ? "Update" : "Save"}
//                 </button>
//                 <button type="button" onClick={closeModal}>
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import "./Style.css";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);

  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    body: "",
    date: ""
  });

  // ===============================
  // FETCH
  // ===============================
  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const res = await api.get("/announcements");
      setAnnouncements(res.data);
    } catch (err) {
      console.error("Fetch announcements failed", err);
    } finally {
      setLoading(false);
      setHasLoaded(true);
    }
  };

  // ===============================
  // HELPERS
  // ===============================
  const isNewAnnouncement = (date) => {
    const published = new Date(date);
    const now = new Date();
    const diffDays = (now - published) / (1000 * 60 * 60 * 24);
    return diffDays <= 3;
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString();

  // ===============================
  // MODAL
  // ===============================
  const openAddModal = () => {
    setEditingId(null);
    setForm({
      title: "",
      body: "",
      date: new Date().toISOString().slice(0, 10)
    });
    setShowModal(true);
  };

  const openEditModal = (a) => {
    setEditingId(a.id);
    setForm({
      title: a.title,
      body: a.body,
      date: a.date
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ===============================
  // ADD / UPDATE
  // ===============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        const res = await api.put(`/announcements/${editingId}`, {
          ...form,
          id: editingId
        });
        setAnnouncements(
          announcements.map(a => a.id === editingId ? res.data : a)
        );
      } else {
        const res = await api.post("/announcements", form);
        setAnnouncements([res.data, ...announcements]);
      }
      closeModal();
    } catch (err) {
      console.error("Save announcement failed", err);
    }
  };

  // ===============================
  // DELETE
  // ===============================
  const deleteAnnouncement = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    await api.delete(`/announcements/${id}`);
    setAnnouncements(announcements.filter(a => a.id !== id));
  };

  // ===============================
  // UI
  // ===============================
  return (
    <div className="students-page">
      <div className="page-header">
        <h2>Announcements</h2>
        <button className="btn primary" onClick={openAddModal}>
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
            <div className="announcement-title">
              <h3>{a.title}</h3>
              {isNewAnnouncement(a.date) && (
                <span className="badge new">NEW</span>
              )}
            </div>

            <div className="actions">
              <button className="edit" onClick={() => openEditModal(a)}>
                Edit
              </button>
              <button className="delete" onClick={() => deleteAnnouncement(a.id)}>
                Delete
              </button>
            </div>
          </div>

          <small className="date">
            Published on {formatDate(a.date)}
          </small>

          <p className="announcement-body">{a.body}</p>
        </div>
      ))}

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingId ? "Edit Announcement" : "Add Announcement"}</h3>

            <form onSubmit={handleSubmit}>
              <input
                name="title"
                placeholder="Title"
                value={form.title}
                onChange={handleChange}
                required
              />

              <textarea
                name="body"
                placeholder="Message"
                value={form.body}
                onChange={handleChange}
                rows={4}
                required
              />

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />

              <div className="modal-actions">
                <button type="submit" className="btn primary">
                  {editingId ? "Update" : "Publish"}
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
