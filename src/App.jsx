// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Students from "./Components/Admin/Students";
// import Teachers from "./Components/Admin/Teachers";
// import ClassOverview from "./Components/Admin/Classes";
// import Timetable from "./Components/Admin/Timetable";
// import Attendance from "./Components/Admin/Attendance";
// import Exams from "./Components/Admin/Result";
// import Announcements from "./Components/Admin/Announcement";
// import Sidebar from "./Components/Admin/Sidebar";
// import Login from "./Components/Login";
// import TeacherDashboard from "./Components/Teacher/Dashboard";
// import TeacherStudents from "./Components/Teacher/Studentslist";
// import TeacherAttendance from "./Components/Teacher/Attendance";
// import TeacherResults from "./Components/Teacher/Exam";
// import TeacherHomework from "./Components/Teacher/Homework";
// import TeacherTimetable from "./Components/Teacher/Attendance";
// import StudentDashboard from "./Components/Student/Dashboard";
// import NavBar from "./component/NavBar";
// import FooteR from "./component/Footer";



// export default function App() {
// return (
// <BrowserRouter>
// <NavBar/>
// <div className="flex">
// <Sidebar/>
// <div className="content">
// <Routes>
// <Route path="/" element={<Login/>} />
// <Route path="/students" element={<Students/>} />
// <Route path="/teachers" element={<Teachers/>} />
// <Route path="/classes" element={<ClassOverview/>} />
// <Route path="/timetable" element={<Timetable/>} />
// <Route path="/attendance" element={<Attendance/>} />
// <Route path="/exams" element={<Exams/>} />
// <Route path="/announcements" element={<Announcements/>} />
// </Routes>
// </div>
// </div>
// <FooteR/>
// </BrowserRouter>
// );
// }






//======================================================
//teacher
//======================================================


// export default function App() {
//   return (
//     <BrowserRouter>
//     <NavBar/>
//       <Routes>

//         {/* Default redirect */}
//         <Route path="/" element={<Login/>} />

//         {/* TEACHER LAYOUT */}
//         {/* <Route path="/teacher" element={<TeacherLayout />}> */}
//           <Route path="/teacher/:teacherId" element={<TeacherDashboard />} />
//           <Route path="/student/:studentId" element={<StudentDashboard />} />
//           <Route path="students" element={<TeacherStudents />} />
//           <Route path="attendance" element={<TeacherAttendance/>} />
//           <Route path="results" element={<TeacherResults/>} />
//           <Route path="homework" element={<TeacherHomework/>} />
//           <Route path="timetable" element={<TeacherTimetable/>} />

//       </Routes>
//     </BrowserRouter>
//   );
// }








import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import NavBar from "./component/NavBar";
import FooteR from "./component/Footer";
import Sidebar from "./Components/Admin/Sidebar";

// Admin
import Students from "./Components/Admin/Students";
import Teachers from "./Components/Admin/Teachers";
import ClassOverview from "./Components/Admin/Classes";
import Timetable from "./Components/Admin/Timetable";
import Attendance from "./Components/Admin/Attendance";
import Exams from "./Components/Admin/Result";
import Announcements from "./Components/Admin/Announcement";

// Teacher
import TeacherDashboard from "./Components/Teacher/Dashboard";
import TeacherStudents from "./Components/Teacher/Studentslist";
import TeacherAttendance from "./Components/Teacher/Attendance";
import TeacherResults from "./Components/Teacher/Exam";
import TeacherHomework from "./Components/Teacher/Homework";
import TeacherTimetable from "./Components/Teacher/Timetable";

// Student
import StudentDashboard from "./Components/Student/Dashboard";

// Auth
import ProtectedRoute from "./Components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <div className="flex">
                <Sidebar />
                <div className="content">
                  <Students />
                </div>
              </div>
            </ProtectedRoute>
          }
        />

        <Route path="/teachers" element={<ProtectedRoute role="admin"><Teachers /></ProtectedRoute>} />
        <Route path="/classes" element={<ProtectedRoute role="admin"><ClassOverview /></ProtectedRoute>} />
        <Route path="/timetable" element={<ProtectedRoute role="admin"><Timetable /></ProtectedRoute>} />
        <Route path="/attendance" element={<ProtectedRoute role="admin"><Attendance /></ProtectedRoute>} />
        <Route path="/exams" element={<ProtectedRoute role="admin"><Exams /></ProtectedRoute>} />
        <Route path="/announcements" element={<ProtectedRoute role="admin"><Announcements /></ProtectedRoute>} />

        {/* ================= TEACHER ================= */}
        <Route
          path="/teacher/:teacherId"
          element={
            <ProtectedRoute role="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/teacher/students" element={<ProtectedRoute role="teacher"><TeacherStudents /></ProtectedRoute>} />
        <Route path="/teacher/attendance" element={<ProtectedRoute role="teacher"><TeacherAttendance /></ProtectedRoute>} />
        <Route path="/teacher/results" element={<ProtectedRoute role="teacher"><TeacherResults /></ProtectedRoute>} />
        <Route path="/teacher/homework" element={<ProtectedRoute role="teacher"><TeacherHomework /></ProtectedRoute>} />
        <Route path="/teacher/timetable" element={<ProtectedRoute role="teacher"><TeacherTimetable /></ProtectedRoute>} />

        {/* ================= STUDENT ================= */}
        <Route
          path="/student/:studentId"
          element={
            <ProtectedRoute role="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>

      <FooteR />
    </BrowserRouter>
  );
}
