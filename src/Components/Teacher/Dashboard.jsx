// import { useEffect, useState } from "react";
// import { api } from "../../api/axios";
// import TeacherStudents from "./Studentslist";
// import TeacherAttendance from "./Attendance";
// import TeacherResults from "./Exam";
// import TeacherHomework from "./Homework";
// import TeacherTimetable from "./Timetable";
// import "./TeacherStyle.css";

// export default function TeacherDashboard() {
//   const loggedInTeacherId = {}; // simulate login
//   const [teacher, setTeacher] = useState(null);
//   const [activeTab, setActiveTab] = useState("students");

//   useEffect(() => {
//     api.get(`/teachers/${loggedInTeacherId}`).then(res => {
//       setTeacher(res.data);
//     });
//   }, []);

//   if (!teacher) return <p>Loading teacher dashboard...</p>;

//   return (
//     <div className="teacher-dashboard">
//       <div style={{ marginBottom: 8 }}>
//         <h2>Teacher Dashboard</h2>
//         <p>
//           <strong>{teacher.name}</strong> — {teacher.subject}
//         </p>
//         <div className="teacher-class">
//           <div className="class-id">Assigned Class: {teacher.classId}</div>
//         </div>
//       </div>

//       <div className="tabs">
//         <button className={`tab-btn ${activeTab === "students" ? "active" : ""}`} onClick={() => setActiveTab("students")}>Students</button>
//         <button className={`tab-btn ${activeTab === "attendance" ? "active" : ""}`} onClick={() => setActiveTab("attendance")}>Attendance</button>
//         <button className={`tab-btn ${activeTab === "results" ? "active" : ""}`} onClick={() => setActiveTab("results")}>Results</button>
//         <button className={`tab-btn ${activeTab === "homework" ? "active" : ""}`} onClick={() => setActiveTab("homework")}>Homework</button>
//         <button className={`tab-btn ${activeTab === "timetable" ? "active" : ""}`} onClick={() => setActiveTab("timetable")}>Timetable</button>
//       </div>

//       <div className="teacher-card">
//         {activeTab === "students" && <TeacherStudents classId={teacher.classId} />}
//         {activeTab === "attendance" && <TeacherAttendance classId={teacher.classId} />}
//         {activeTab === "results" && <TeacherResults classId={teacher.classId} />}
//         {activeTab === "homework" && <TeacherHomework classId={teacher.classId} />}
//         {activeTab === "timetable" && <TeacherTimetable classId={teacher.classId} />}
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { api } from "../../api/axios";
import TeacherStudents from "./Studentslist";
import TeacherAttendance from "./Attendance";
import TeacherResults from "./Exam";
import TeacherHomework from "./Homework";
import TeacherTimetable from "./Timetable";
import "./TeacherStyle.css";

export default function TeacherDashboard() {
  const { teacherId } = useParams();
  const [teacher, setTeacher] = useState(null);
  const [activeTab, setActiveTab] = useState("students");

  // 🔐 Route protection
  const loggedTeacher = localStorage.getItem("teacher");
  if (!loggedTeacher) {
    return <Navigate to="/login" />;
  }

    const getClassName = (id) =>
    classes.find(c => c.id === id)?.name || "—";


  useEffect(() => {
    api.get(`/teachers/${teacherId}`).then((res) => {
      setTeacher(res.data);
      console.log(res.data);
      
    });
  }, [teacherId]);

  if (!teacher) return <p>Loading teacher dashboard...</p>;

  return (
    <div className="teacher-dashboard">
      <div className="teacher-header">
        <h2>Teacher Dashboard</h2>
        <p>
          <strong>{teacher.name}</strong> — {teacher.subject}
        </p>
        <div className="teacher-class">
          Assigned Class: <strong>{teacher.classId}</strong>
        </div>
      </div>

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === "students" ? "active" : ""}`}
          onClick={() => setActiveTab("students")}
        >
          Students
        </button>
        <button
          className={`tab-btn ${activeTab === "attendance" ? "active" : ""}`}
          onClick={() => setActiveTab("attendance")}
        >
          Attendance
        </button>
        <button
          className={`tab-btn ${activeTab === "results" ? "active" : ""}`}
          onClick={() => setActiveTab("results")}
        >
          Results
        </button>
        <button
          className={`tab-btn ${activeTab === "homework" ? "active" : ""}`}
          onClick={() => setActiveTab("homework")}
        >
          Homework
        </button>
        <button
          className={`tab-btn ${activeTab === "timetable" ? "active" : ""}`}
          onClick={() => setActiveTab("timetable")}
        >
          Timetable
        </button>
      </div>

      <div className="teacher-card">
        {activeTab === "students" && (
          <TeacherStudents classId={teacher.classId} />
        )}
        {activeTab === "attendance" && (
          <TeacherAttendance classId={teacher.classId} />
        )}
        {activeTab === "results" && (
          <TeacherResults classId={teacher.classId} />
        )}
        {activeTab === "homework" && (
          <TeacherHomework classId={teacher.classId} />
        )}
        {activeTab === "timetable" && (
          <TeacherTimetable classId={teacher.classId} />
        )}
      </div>
    </div>
  );
}
