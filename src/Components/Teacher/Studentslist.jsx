import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import "./TeacherStyle.css";

export default function TeacherStudents({ classId }) {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    api.get(`/students?classId=${classId}`).then(res => {
      setStudents(res.data);
    });
  }, [classId]);

  return (
    <div className="teacher-section">
      <h3>Students</h3>
      <ul className="teacher-list">
        {students.map(s => (
          <li key={s.id}>{s.name} (Reg: {s.registerNum || '-'})</li>
        ))}
      </ul>
    </div>
  );
}
