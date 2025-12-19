// import { useEffect, useState } from "react";
// import { api } from "../../api/axios";
// import "./TeacherStyle.css";

// export default function TeacherAttendance({ classId }) {
//   const [students, setStudents] = useState([]);

//   useEffect(() => {
//     api.get(`/students?classId=${classId}`).then(res => {
//       setStudents(res.data);
//     });
//   }, [classId]);

//   const markAttendance = (studentId, status) => {
//     api.post("/attendance", {
//       studentId,
//       date: new Date().toISOString().split("T")[0],
//       status
//     });
//   };

//   return (
//     <div className="teacher-section">
//       <h3>Daily Attendance</h3>
//       <ul className="teacher-list">
//         {students.map(s => (
//           <li key={s.id}>
//             <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
//               <div>{s.name}</div>
//               <div>
//                 <button className="action-btn primary" onClick={() => markAttendance(s.id, "present")}>Present</button>
//                 <button className="action-btn danger" style={{marginLeft:8}} onClick={() => markAttendance(s.id, "absent")}>Absent</button>
//               </div>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }






import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import "./TeacherStyle.css";

export default function TeacherAttendance({ classId }) {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7) // YYYY-MM
  );


  const today = new Date().toISOString().split("T")[0];

  // ===============================
  // FETCH STUDENTS + ATTENDANCE
  // ===============================
  useEffect(() => {
    fetchStudents();
    fetchAttendance();
  }, [classId]);

  const fetchStudents = async () => {
    const res = await api.get(`/students?classId=${classId}`);
    setStudents(res.data);
  };

  const fetchAttendance = async () => {
    const res = await api.get("/attendance");
    setAttendance(res.data);
  };

  // ===============================
  // ADD / UPDATE ATTENDANCE
  // ===============================
  const markAttendance = async (studentId, status) => {
    const existing = attendance.find(
      a => a.studentId === studentId && a.date === today
    );

    if (existing) {
      // UPDATE
      await api.put(`/attendance/${existing.id}`, {
        ...existing,
        status
      });
    } else {
      // CREATE
      await api.post("/attendance", {
        studentId,
        date: today,
        status
      });
    }

    fetchAttendance();
  };

  // ===============================
  // DELETE ATTENDANCE
  // ===============================
  const deleteAttendance = async (id) => {
    if (!window.confirm("Delete this attendance record?")) return;
    await api.delete(`/attendance/${id}`);
    fetchAttendance();
  };

  // ===============================
  // FILTER MONTHLY ATTENDANCE
  // ===============================
  const classStudentIds = students.map(s => s.id);

  const monthlyAttendance = attendance.filter(a =>
    classStudentIds.includes(a.studentId) &&
    a.date.startsWith(selectedMonth)
  );

  const getStudentName = (id) =>
    students.find(s => s.id === id)?.name || "Unknown";

  // ===============================
  // UI
  // ===============================
  return (
    <main className="teacher-section">

      {/* ================= DAILY ATTENDANCE ================= */}
      <section>
        <header>
          <h3> Daily Attendance</h3>
          <p>Date: <strong>{today}</strong></p>
        </header>

        <ul className="teacher-list">
          {students.map(s => {
            const todayRecord = attendance.find(
              a => a.studentId === s.id && a.date === today
            );

            return (
              <li key={s.id}>
                <div className="attendance-row">
                  <span>{s.name}</span>

                  <div>
                    <button
                      className="action-btn primary"
                      onClick={() => markAttendance(s.id, "present")}
                    >
                      Present
                    </button>

                    <button
                      className="action-btn danger"
                      onClick={() => markAttendance(s.id, "absent")}
                    >
                      Absent
                    </button>

                    {todayRecord && (
                      <span className="today-status">
                        {todayRecord.status}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ================= MONTHLY REPORT ================= */}
      <section>
        <header>
          <h3>Monthly Attendance</h3>
        </header>

        <div className="filter-row">
          <label>
            Select Month:
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            />
          </label>
        </div>

        {monthlyAttendance.length === 0 ? (
          <p>No attendance records found</p>
        ) : (
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Student</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {monthlyAttendance.map(a => (
                <tr key={a.id}>
                  <td>{a.date}</td>
                  <td>{getStudentName(a.studentId)}</td>
                  <td>
                    <span
                      className={
                        a.status === "present"
                          ? "status-present"
                          : "status-absent"
                      }
                    >
                      {a.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="action-btn danger"
                      onClick={() => deleteAttendance(a.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

    </main>
  );
}
