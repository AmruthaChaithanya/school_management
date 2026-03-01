import { useEffect, useState } from "react";
import { api } from "../../api/axios";

export default function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    const [attRes, stuRes, classRes] = await Promise.all([
      api.get("/attendance"),
      api.get("/students"),
      api.get("/classes"),
    ]);

    setAttendance(attRes.data);
    setStudents(stuRes.data);
    setClasses(classRes.data);
  };

  const getStudent = (id) =>
    students.find((s) => s.id === id);

  const getClassName = (classId) =>
    classes.find((c) => c.id === classId)?.name || "—";

  const dailyAttendance = attendance.filter(
    (a) => a.date === selectedDate
  );

  return (
    <main className="admin-section">
      <h2>Attendance Reports</h2>

      <div className="filter-row">
        <label>
          Select Date:
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </label>
      </div>

      {dailyAttendance.length === 0 ? (
        <p>No attendance found for this date</p>
      ) : (
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Student</th>
              <th>Class</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {dailyAttendance.map((a) => {
              const student = getStudent(a.studentId);

              return (
                <tr key={a.id}>
                  <td>{a.date}</td>
                  <td>{student?.name || "Unknown"}</td>
                  <td>{getClassName(student?.classId)}</td>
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
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </main>
  );
}
