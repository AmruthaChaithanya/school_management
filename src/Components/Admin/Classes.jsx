
//==============================================================================================================================================

// import { useEffect, useState } from "react";
// import { api } from "../api/axios";

// export default function ClassOverview() {
//   const [classes, setClasses] = useState([]);
//   const [students, setStudents] = useState([]);
//   const [teachers, setTeachers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // form states
//   const [className, setClassName] = useState("");
//   const [editingId, setEditingId] = useState(null);

//   // ===============================
//   // FETCH ALL DATA
//   // ===============================
//   useEffect(() => {
//     fetchAll();
//   }, []);

//   const fetchAll = async () => {
//     try {
//       setLoading(true);
//       const [classRes, studentRes, teacherRes] = await Promise.all([
//         api.get("/classes"),
//         api.get("/students"),
//         api.get("/teachers"),
//       ]);

//       setClasses(classRes.data);
//       setStudents(studentRes.data);
//       setTeachers(teacherRes.data);
//     } catch (err) {
//       console.error("Failed to load class overview", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ===============================
//   // CRUD OPERATIONS
//   // ===============================
//   const handleAddOrUpdate = async () => {
//     if (!className.trim()) return alert("Class name required");

//     try {
//       if (editingId) {
//         await api.put(`/classes/${editingId}`, { name: className });
//       } else {
//         await api.post("/classes", { name: className });
//       }
//       setClassName("");
//       setEditingId(null);
//       fetchAll();
//     } catch (err) {
//       console.error("Failed to save class", err);
//     }
//   };

//   const handleEdit = (cls) => {
//     setClassName(cls.name);
//     setEditingId(cls.id);
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this class?")) return;
//     try {
//       await api.delete(`/classes/${id}`);
//       fetchAll();
//     } catch (err) {
//       console.error("Failed to delete class", err);
//     }
//   };

//   // ===============================
//   // HELPERS
//   // ===============================
//   const getTeacherForClass = (classId) =>
//     teachers.find((t) => t.classId === classId);

//   const getStudentsForClass = (classId) =>
//     students.filter((s) => s.classId === classId);

//   // ===============================
//   // UI
//   // ===============================
//   if (loading) return <p>Loading class overview...</p>;

//   return (
//     <div className="class-overview-page">
//       <h2>Class Overview</h2>

//       {/* ADD / EDIT CLASS */}
//       <div className="class-form">
//         <input
//           type="text"
//           placeholder="Enter class name"
//           value={className}
//           onChange={(e) => setClassName(e.target.value)}
//         />
//         <button onClick={handleAddOrUpdate}>
//           {editingId ? "Update Class" : "Add Class"}
//         </button>
//         {editingId && (
//           <button onClick={() => {
//             setEditingId(null);
//             setClassName("");
//           }}>
//             Cancel
//           </button>
//         )}
//       </div>

//       {classes.map((cls) => {
//         const teacher = getTeacherForClass(cls.id);
//         const classStudents = getStudentsForClass(cls.id);

//         return (
//           <div key={cls.id} className="class-card">
//             <div className="class-header">
//               <h3>Class {cls.name}</h3>

//               <div className="class-actions">
//                 <button onClick={() => handleEdit(cls)}>Edit</button>
//                 <button onClick={() => handleDelete(cls.id)}>Delete</button>
//               </div>

//               <p>
//                 <strong>Teacher:</strong>{" "}
//                 {teacher
//                   ? `${teacher.name} (${teacher.subject})`
//                   : "Not Assigned"}
//               </p>
//             </div>

//             <div className="student-section">
//               <h4>Students ({classStudents.length})</h4>

//               {classStudents.length === 0 ? (
//                 <p>No students in this class</p>
//               ) : (
//                 <table>
//                   <thead>
//                     <tr>
//                       <th>Name</th>
//                       <th>Register No</th>
//                       <th>Parent</th>
//                       <th>Age</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {classStudents.map((s) => (
//                       <tr key={s.id}>
//                         <td>{s.name}</td>
//                         <td>{s.registerNum}</td>
//                         <td>{s.parent}</td>
//                         <td>{s.age}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }

//===============================================================================================


// import { useEffect, useState } from "react";
// import { api } from "../api/axios";
// import "./Style.css";

// export default function ClassOverview() {
//   const [classes, setClasses] = useState([]);
//   const [students, setStudents] = useState([]);
//   const [teachers, setTeachers] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [hasLoaded, setHasLoaded] = useState(false);

//   const [showModal, setShowModal] = useState(false);
//   const [editingId, setEditingId] = useState(null);

//   const [form, setForm] = useState({
//     name: ""
//   });

//   // ===============================
//   // FETCH DATA
//   // ===============================
//   useEffect(() => {
//     fetchAll();
//   }, []);

//   const fetchAll = async () => {
//     try {
//       setLoading(true);
//       const [classRes, studentRes, teacherRes] = await Promise.all([
//         api.get("/classes"),
//         api.get("/students"),
//         api.get("/teachers")
//       ]);

//       setClasses(classRes.data);
//       setStudents(studentRes.data);
//       setTeachers(teacherRes.data);
//     } catch (err) {
//       console.error("Failed to load classes", err);
//     } finally {
//       setLoading(false);
//       setHasLoaded(true);
//     }
//   };

//   // ===============================
//   // FORM HANDLERS
//   // ===============================
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const openAddModal = () => {
//     setEditingId(null);
//     setForm({ name: "" });
//     setShowModal(true);
//   };

//   const openEditModal = (cls) => {
//     setEditingId(cls.id);
//     setForm({ name: cls.name });
//     setShowModal(true);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setEditingId(null);
//   };

//   // ===============================
//   // ADD / UPDATE
//   // ===============================
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (editingId) {
//         const res = await api.put(`/classes/${editingId}`, {
//           id: editingId,
//           name: form.name
//         });
//         setClasses(classes.map(c => c.id === editingId ? res.data : c));
//       } else {
//         const res = await api.post("/classes", form);
//         setClasses([res.data, ...classes]);
//       }
//       closeModal();
//     } catch (err) {
//       console.error("Save class failed", err);
//     }
//   };

//   // ===============================
//   // DELETE
//   // ===============================
//   const deleteClass = async (id) => {
//     if (!window.confirm("Delete this class?")) return;

//     await api.delete(`/classes/${id}`);
//     setClasses(classes.filter(c => c.id !== id));
//   };

//   // ===============================
//   // HELPERS
//   // ===============================
//   const getTeacherForClass = (classId) =>
//     teachers.find(t => t.classId === classId);

//   const getStudentsForClass = (classId) =>
//     students.filter(s => s.classId === classId);

//   // ===============================
//   // UI
//   // ===============================
//   return (
//     <div className="students-page">
//       <div className="page-header">
//         <h2>Class Overview</h2>
//         <button className="btn primary" onClick={openAddModal}>
//           + Add Class
//         </button>
//       </div>

//       {loading && <p>Loading classes...</p>}

//       {!loading && hasLoaded && classes.length === 0 && (
//         <p>No classes found</p>
//       )}

//       {!loading && classes.map(cls => {
//         const teacher = getTeacherForClass(cls.id);
//         const classStudents = getStudentsForClass(cls.id);

//         return (
//           <div key={cls.id} className="class-card">
//             <div className="class-header">
//               <h3>Class {cls.name}</h3>

//               <p>
//                 <strong>Teacher:</strong>{" "}
//                 {teacher
//                   ? `${teacher.name} (${teacher.subject})`
//                   : "Not Assigned"}
//               </p>

//               <div className="actions">
//                 <button className="edit" onClick={() => openEditModal(cls)}>
//                   Edit
//                 </button>
//                 <button className="delete" onClick={() => deleteClass(cls.id)}>
//                   Delete
//                 </button>
//               </div>

//             </div>

//             <div className="student-section">
//               <h4>Students ({classStudents.length})</h4>

//               {classStudents.length === 0 ? (
//                 <p>No students in this class</p>
//               ) : (
//                 <div className="table-container">
//                   <table className="student-table">
//                   <thead>
//                     <tr>
//                       <th>Name</th>
//                       <th>Register No</th>
//                       <th>Parent</th>
//                       <th>Age</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {classStudents.map(s => (
//                       <tr key={s.id}>
//                         <td>{s.name}</td>
//                         <td>{s.registerNum}</td>
//                         <td>{s.parent}</td>
//                         <td>{s.age}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                   </table>
//                 </div>
//               )}
//             </div>
//           </div>
//         );
//       })}

//       {/* MODAL */}
//       {showModal && (
//         <div className="modal-overlay">
//           <div className="modal">
//             <h3>{editingId ? "Edit Class" : "Add Class"}</h3>

//             <form onSubmit={handleSubmit}>
//               <input
//                 name="name"
//                 placeholder="Class Name"
//                 value={form.name}
//                 onChange={handleChange}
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


//=======================================================================================



import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import "./Style.css";

export default function ClassOverview() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    teacherId: "",
    studentIds: []
  });

  // ===============================
  // FETCH DATA
  // ===============================
  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [classRes, studentRes, teacherRes] = await Promise.all([
        api.get("/classes"),
        api.get("/students"),
        api.get("/teachers")
      ]);

      setClasses(classRes.data);
      setStudents(studentRes.data);
      setTeachers(teacherRes.data);
    } catch (err) {
      console.error("Failed to load classes", err);
    } finally {
      setLoading(false);
      setHasLoaded(true);
    }
  };

  // ===============================
  // MODAL OPEN / CLOSE
  // ===============================
  const openAddModal = () => {
    setEditingId(null);
    setForm({
      name: "",
      teacherId: "",
      studentIds: []
    });
    setShowModal(true);
  };

  const openEditModal = (cls) => {
    const teacher = teachers.find(t => t.classId === cls.id);
    const classStudents = students.filter(s => s.classId === cls.id);

    setEditingId(cls.id);
    setForm({
      name: cls.name,
      teacherId: teacher ? teacher.id : "",
      studentIds: classStudents.map(s => s.id)
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  // ===============================
  // FORM HANDLERS
  // ===============================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleStudent = (id) => {
    setForm(prev => ({
      ...prev,
      studentIds: prev.studentIds.includes(id)
        ? prev.studentIds.filter(sid => sid !== id)
        : [...prev.studentIds, id]
    }));
  };

  // ===============================
  // ADD / UPDATE CLASS
  // ===============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let classId = editingId;

      // SAVE / UPDATE CLASS
      if (editingId) {
        const res = await api.put(`/classes/${editingId}`, {
          id: editingId,
          name: form.name
        });
        setClasses(classes.map(c => c.id === editingId ? res.data : c));
      } else {
        const res = await api.post("/classes", { name: form.name });
        classId = res.data.id;
        setClasses([res.data, ...classes]);
      }

      // REMOVE OLD TEACHER
      teachers
        .filter(t => t.classId === classId && t.id !== Number(form.teacherId))
        .forEach(async t => {
          await api.put(`/teachers/${t.id}`, { ...t, classId: null });
        });

      // ASSIGN TEACHER
      if (form.teacherId) {
        const teacher = teachers.find(t => t.id === Number(form.teacherId));
        await api.put(`/teachers/${teacher.id}`, {
          ...teacher,
          classId
        });
      }

      // REMOVE STUDENTS NOT SELECTED
      students
        .filter(s => s.classId === classId && !form.studentIds.includes(s.id))
        .forEach(async s => {
          await api.put(`/students/${s.id}`, { ...s, classId: null });
        });

      // ASSIGN STUDENTS
      form.studentIds.forEach(async id => {
        const student = students.find(s => s.id === id);
        await api.put(`/students/${id}`, { ...student, classId });
      });

      fetchAll();
      closeModal();
    } catch (err) {
      console.error("Save class failed", err);
    }
  };

  // ===============================
  // DELETE CLASS
  // ===============================
  const deleteClass = async (id) => {
    if (!window.confirm("Delete this class?")) return;

    await api.delete(`/classes/${id}`);

    // UNASSIGN STUDENTS & TEACHER
    students
      .filter(s => s.classId === id)
      .forEach(async s => {
        await api.put(`/students/${s.id}`, { ...s, classId: null });
      });

    teachers
      .filter(t => t.classId === id)
      .forEach(async t => {
        await api.put(`/teachers/${t.id}`, { ...t, classId: null });
      });

    setClasses(classes.filter(c => c.id !== id));
  };

  // ===============================
  // HELPERS
  // ===============================
  const getTeacherForClass = (classId) =>
    teachers.find(t => t.classId === classId);

  const getStudentsForClass = (classId) =>
    students.filter(s => s.classId === classId);

  // ===============================
  // UI
  // ===============================
  return (
    <div className="students-page">
      <div className="page-header">
        <h2>Class Overview</h2>
        <button className="btn primary" onClick={openAddModal}>
          + Add Class
        </button>
      </div>

      {loading && <p>Loading classes...</p>}
      {!loading && hasLoaded && classes.length === 0 && <p>No classes found</p>}

      {!loading && classes.map(cls => {
        const teacher = getTeacherForClass(cls.id);
        const classStudents = getStudentsForClass(cls.id);

        return (
          <div key={cls.id} className="class-card">
            <div className="class-header">
              <h3>Class {cls.name}</h3>

              <p>
                <strong>Teacher:</strong>{" "}
                {teacher ? `${teacher.name} (${teacher.subject})` : "Not Assigned"}
              </p>

              <div className="actions">
                <button className="edit" onClick={() => openEditModal(cls)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteClass(cls.id)}>
                  Delete
                </button>
              </div>
            </div>

            <div className="student-section">
              <h4>Students ({classStudents.length})</h4>

              {classStudents.length === 0 ? (
                <p>No students in this class</p>
              ) : (
                <div className="table-container">
                  <table className="student-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Register No</th>
                        <th>Parent</th>
                        <th>Age</th>
                      </tr>
                    </thead>
                    <tbody>
                      {classStudents.map(s => (
                        <tr key={s.id}>
                          <td>{s.name}</td>
                          <td>{s.registerNum}</td>
                          <td>{s.parent}</td>
                          <td>{s.age}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal large">
            <h3>{editingId ? "Edit Class" : "Add Class"}</h3>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Class Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <select
                value={form.teacherId}
                onChange={e => setForm({ ...form, teacherId: e.target.value })}
              >
                <option value="">Assign Class Teacher</option>
                {teachers.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.subject})
                  </option>
                ))}
              </select>

              <div className="student-select">
                <h4>Assign Students</h4>
                {students.map(s => (
                  <label key={s.id} className="checkbox-row">
                    <input
                      type="checkbox"
                      checked={form.studentIds.includes(s.id)}
                      onChange={() => toggleStudent(s.id)}
                    />
                    {s.name} (Reg: {s.registerNum})
                  </label>
                ))}
              </div>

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
