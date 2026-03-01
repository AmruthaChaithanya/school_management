import { useEffect, useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { api } from "../../api/axios";

import StudentAttendance from "./Attendance";
import StudentResults from "./Marks";
import StudentTimetable from "./Timetable";
import StudentHomework from "./Homework";
import StudentAnnouncements from "./Announcement";
import "./StudentStyle.css";


const StudentDashboard = () => {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);
  const [activeTab, setActiveTab] = useState("attendance");

  const loggedStudent = localStorage.getItem("student");
  if (!loggedStudent) {
    return <Navigate to="/login" />;
  }

  useEffect(() => {
    api.get(`/students/${studentId}`).then((res) => {
      setStudent(res.data);
    });
  }, [studentId]);

  if (!student) return <p>Loading student dashboard...</p>;

  return (
    <div className="student-dashboard">
      <div className="student-header">
        <h2>Student Dashboard</h2>
        <p>
          <strong>{student.name}</strong> — Reg No: {student.registerNum}
        </p>
        <p>Class ID: <strong>{student.classId}</strong></p>
      </div>

      <div className="tabs">
        <button className={activeTab === "attendance" ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab("attendance")}>
          Attendance
        </button>
        <button className={activeTab === "results" ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab("results")}>
          Results
        </button>
        <button className={activeTab === "timetable" ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab("timetable")}>
          Timetable
        </button>
        <button className={activeTab === "homework" ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab("homework")}>
          Homework
        </button>
        <button className={activeTab === "announcements" ? "tab-btn active" : "tab-btn"} onClick={() => setActiveTab("announcements")}>
          Announcements
        </button>
      </div>

      <div className="student-card">
        {activeTab === "attendance" && <StudentAttendance studentId={student.id} />}
        {activeTab === "results" && <StudentResults studentId={student.id} />}
        {activeTab === "timetable" && <StudentTimetable classId={student.classId} />}
        {activeTab === "homework" && <StudentHomework />}
        {activeTab === "announcements" && <StudentAnnouncements />}
      </div>
    </div>
  );
};

export default StudentDashboard;
