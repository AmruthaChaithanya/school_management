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
    <div>
      <h3>Attendance</h3>
      <p><strong>Attendance Percentage:</strong> {percentage}%</p>
    </div>
  );
};

export default StudentAttendance;
