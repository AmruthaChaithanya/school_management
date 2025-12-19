// import { useEffect, useState } from "react";
// import { api } from "../../api/axios";
// import "./TeacherStyle.css";

// export default function TeacherResults({ classId }) {
//   const [students, setStudents] = useState([]);

//   useEffect(() => {
//     api.get(`/students?classId=${classId}`).then(res => {
//       setStudents(res.data);
//     });
//   }, [classId]);

//   const saveResult = (studentId, marks) => {
//     api.post("/results", {
//       studentId,
//       exam: "Term1",
//       marks
//     });
//   };

//   return (
//     <div className="teacher-section">
//       <h3>Enter Exam Marks</h3>
//       <ul className="teacher-list">
//         {students.map(s => (
//           <li key={s.id} style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
//             <div>{s.name}</div>
//             <div>
//               <button className="action-btn" onClick={() => saveResult(s.id, { Math: 80, English: 75 })}>Save Marks</button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }








// import { useEffect, useState } from "react";
// import { api } from "../../api/axios";

// export default function TeacherMarks({ teacherId }) {
//   const [teacher, setTeacher] = useState(null);
//   const [students, setStudents] = useState([]);
//   const [results, setResults] = useState([]);

//   const [selectedStudent, setSelectedStudent] = useState(null);
//   const [exam, setExam] = useState("Term1");
//   const [marks, setMarks] = useState({});
//   const [editingId, setEditingId] = useState(null);

//   // =========================
//   // FETCH TEACHER DATA
//   // =========================
//   useEffect(() => {
//     fetchTeacher();
//   }, [teacherId]);

//   const fetchTeacher = async () => {
//     const res = await api.get(`/teachers/${teacherId}`);
//     setTeacher(res.data);
//   };

//   // =========================
//   // FETCH STUDENTS & RESULTS
//   // =========================
//   useEffect(() => {
//     if (!teacher) return;

//     fetchStudents();
//     fetchResults();
//   }, [teacher]);

//   const fetchStudents = async () => {
//     const res = await api.get(`/students?classId=${teacher.classId}`);
//     setStudents(res.data);
//   };

//   const fetchResults = async () => {
//     const res = await api.get("/results");
//     setResults(res.data);
//   };

//   // =========================
//   // SUBJECT LIST (from teacher)
//   // =========================
//   const subjects = [teacher?.subject];

//   // =========================
//   // OPEN MODAL (ADD / EDIT)
//   // =========================
//   const openModal = (student, result = null) => {
//     setSelectedStudent(student);

//     if (result) {
//       setEditingId(result.id);
//       setExam(result.exam);
//       setMarks(result.marks);
//     } else {
//       setEditingId(null);
//       setExam("Term1");
//       setMarks({});
//     }

//     const modal = new window.bootstrap.Modal(
//       document.getElementById("marksModal")
//     );
//     modal.show();
//   };

//   // =========================
//   // SAVE MARKS
//   // =========================
//   const saveMarks = async () => {
//     const payload = {
//       studentId: selectedStudent.id,
//       exam,
//       marks
//     };

//     if (editingId) {
//       await api.put(`/results/${editingId}`, payload);
//     } else {
//       await api.post("/results", payload);
//     }

//     fetchResults();
//     window.bootstrap.Modal.getInstance(
//       document.getElementById("marksModal")
//     ).hide();
//   };

//   // =========================
//   // DELETE MARKS
//   // =========================
//   const deleteMarks = async (id) => {
//     if (!window.confirm("Delete marks?")) return;
//     await api.delete(`/results/${id}`);
//     fetchResults();
//   };

//   // =========================
//   // HELPER
//   // =========================
//   const getStudentResult = (studentId) =>
//     results.find(
//       (r) => r.studentId === studentId && r.exam === exam
//     );

//   // =========================
//   // UI
//   // =========================
//   return (
//     <main className="container py-4">
//       <h3 className="mb-3">
//         Marks Entry – Class {teacher?.classId} ({teacher?.subject})
//       </h3>

//       {/* ================= STUDENT LIST ================= */}
//       <table className="table table-bordered">
//         <thead className="table-light">
//           <tr>
//             <th>Student</th>
//             <th>Marks</th>
//             <th>Action</th>
//           </tr>
//         </thead>

//         <tbody>
//           {students.map((s) => {
//             const result = getStudentResult(s.id);
//             return (
//               <tr key={s.id}>
//                 <td>{s.name}</td>
//                 <td>
//                   {result
//                     ? Object.entries(result.marks).map(
//                         ([sub, mark]) => (
//                           <div key={sub}>
//                             {sub}: <strong>{mark}</strong>
//                           </div>
//                         )
//                       )
//                     : "—"}
//                 </td>
//                 <td>
//                   <button
//                     className="btn btn-sm btn-primary me-2"
//                     onClick={() => openModal(s, result)}
//                   >
//                     {result ? "Edit" : "Add"}
//                   </button>

//                   {result && (
//                     <button
//                       className="btn btn-sm btn-danger"
//                       onClick={() => deleteMarks(result.id)}
//                     >
//                       Delete
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             );
//           })}
//         </tbody>
//       </table>

//       {/* ================= MODAL ================= */}
//       <div
//         className="modal fade"
//         id="marksModal"
//         tabIndex="-1"
//       >
//         <div className="modal-dialog">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h5 className="modal-title">
//                 Marks – {selectedStudent?.name}
//               </h5>
//               <button
//                 type="button"
//                 className="btn-close"
//                 data-bs-dismiss="modal"
//               />
//             </div>

//             <div className="modal-body">
//               <div className="mb-3">
//                 <label className="form-label">Exam</label>
//                 <select
//                   className="form-select"
//                   value={exam}
//                   onChange={(e) => setExam(e.target.value)}
//                 >
//                   <option>Term1</option>
//                   <option>Term2</option>
//                   <option>Final</option>
//                 </select>
//               </div>

//               {subjects.map((sub) => (
//                 <div className="mb-3" key={sub}>
//                   <label className="form-label">{sub}</label>
//                   <input
//                     type="number"
//                     className="form-control"
//                     value={marks[sub] || ""}
//                     onChange={(e) =>
//                       setMarks({
//                         ...marks,
//                         [sub]: Number(e.target.value)
//                       })
//                     }
//                   />
//                 </div>
//               ))}
//             </div>

//             <div className="modal-footer">
//               <button
//                 className="btn btn-secondary"
//                 data-bs-dismiss="modal"
//               >
//                 Cancel
//               </button>
//               <button
//                 className="btn btn-success"
//                 onClick={saveMarks}
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }
















import { useEffect, useState } from "react";
import { api } from "../../api/axios";

export default function TeacherMarks({ teacherId: propTeacherId }) {
  // =========================
  // SAFE TEACHER ID
  // =========================
  // const teacherId =
  //   propTeacherId || Number(localStorage.getItem("teacherId"));

  const storedTeacher = JSON.parse(localStorage.getItem("teacher"));
const teacherId = propTeacherId || storedTeacher?.id;


  const [teacher, setTeacher] = useState(null);
  const [students, setStudents] = useState([]);
  const [results, setResults] = useState([]);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [exam, setExam] = useState("Term1");
  const [marks, setMarks] = useState({});
  const [editingId, setEditingId] = useState(null);

  // =========================
  // FETCH TEACHER
  // =========================
  useEffect(() => {
    if (!teacherId) return;

    const fetchTeacher = async () => {
      try {
        const res = await api.get(`/teachers/${teacherId}`);
        setTeacher(res.data);
      } catch (err) {
        console.error("Failed to load teacher", err);
      }
    };

    fetchTeacher();
  }, [teacherId]);

  // =========================
  // FETCH STUDENTS + RESULTS
  // =========================
  useEffect(() => {
    if (!teacher) return;

    const fetchData = async () => {
      try {
        const [studentsRes, resultsRes] = await Promise.all([
          api.get(`/students?classId=${teacher.classId}`),
          api.get("/results")
        ]);

        setStudents(studentsRes.data);
        setResults(resultsRes.data);
      } catch (err) {
        console.error("Failed to load data", err);
      }
    };

    fetchData();
  }, [teacher]);

  // =========================
  // SUBJECT (TEACHER ONLY)
  // =========================
  const subjects = teacher ? [teacher.subject] : [];

  // =========================
  // OPEN MODAL
  // =========================
  const openModal = (student, result = null) => {
    setSelectedStudent(student);

    if (result) {
      setEditingId(result.id);
      setExam(result.exam);
      setMarks(result.marks);
    } else {
      setEditingId(null);
      setExam("Term1");
      setMarks({});
    }

    const modalEl = document.getElementById("marksModal");
    const modal =
      window.bootstrap.Modal.getInstance(modalEl) ||
      new window.bootstrap.Modal(modalEl);

    modal.show();
  };

  // =========================
  // SAVE MARKS
  // =========================
  const saveMarks = async () => {
    try {
      const payload = {
        studentId: selectedStudent.id,
        exam,
        marks
      };

      if (editingId) {
        await api.put(`/results/${editingId}`, payload);
      } else {
        await api.post("/results", payload);
      }

      const res = await api.get("/results");
      setResults(res.data);

      window.bootstrap.Modal.getInstance(
        document.getElementById("marksModal")
      ).hide();
    } catch (err) {
      console.error("Failed to save marks", err);
    }
  };

  // =========================
  // DELETE MARKS
  // =========================
  const deleteMarks = async (id) => {
    if (!window.confirm("Delete marks?")) return;

    try {
      await api.delete(`/results/${id}`);
      setResults((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  // =========================
  // HELPER
  // =========================
  const getStudentResult = (studentId) =>
    results.find(
      (r) => r.studentId === studentId && r.exam === exam
    );

  // =========================
  // UI
  // =========================
  if (!teacher) return <p className="p-3">Loading marks...</p>;

  return (
    <main className="container py-4">
      <h3 className="mb-3">
        Marks Entry – Class {teacher.classId} ({teacher.subject})
      </h3>

      {/* ================= STUDENTS TABLE ================= */}
      <table className="table table-bordered">
        <thead className="table-light">
          <tr>
            <th>Student</th>
            <th>Marks</th>
            <th width="160">Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => {
            const result = getStudentResult(s.id);

            return (
              <tr key={s.id}>
                <td>{s.name}</td>

                <td>
                  {result
                    ? Object.entries(result.marks).map(
                        ([sub, mark]) => (
                          <div key={`${result.id}-${sub}`}>
                            {sub}: <strong>{mark}</strong>
                          </div>
                        )
                      )
                    : "—"}
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => openModal(s, result)}
                  >
                    {result ? "Edit" : "Add"}
                  </button>

                  {result && (
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteMarks(result.id)}
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* ================= MODAL ================= */}
      <div
        className="modal fade"
        id="marksModal"
        tabIndex="-1"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                Marks – {selectedStudent?.name}
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              />
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Exam</label>
                <select
                  className="form-select"
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                >
                  <option value="Term1">Term1</option>
                  <option value="Term2">Term2</option>
                  <option value="Final">Final</option>
                </select>
              </div>

              {subjects.map((sub) => (
                <div className="mb-3" key={sub}>
                  <label className="form-label">{sub}</label>
                  <input
                    type="number"
                    className="form-control"
                    value={marks[sub] ?? ""}
                    onChange={(e) =>
                      setMarks({
                        ...marks,
                        [sub]: Number(e.target.value)
                      })
                    }
                  />
                </div>
              ))}
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button
                className="btn btn-success"
                onClick={saveMarks}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
