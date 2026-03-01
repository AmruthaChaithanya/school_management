import { useEffect, useState } from "react";
import { api } from "../../api/axios";

const StudentAttendance = ({ studentId }) => {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    api.get(`/attendance?studentId=${studentId}`).then((res) => {
      setAttendance(res.data);
    });
  }, [studentId]);

  const presentCount = attendance.filter(a => a.status === "present").length;
  const percentage = attendance.length
    ? Math.round((presentCount / attendance.length) * 100)
    : 0;

  return (
    <div className="student-attendance" style={{ "--att-percent": `${percentage}%` }}>
      <div className="attendance-header">
        <h3>Attendance</h3>
        <p className="attendance-stats"><strong>{presentCount}</strong> / {attendance.length} days</p>
      </div>

      <div className="attendance-summary">
        <div className="attendance-percentage"><strong>{percentage}%</strong></div>
        <div className="attendance-bar" aria-hidden>
          <div className="attendance-fill" style={{ width: `${percentage}%` }} />
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;
