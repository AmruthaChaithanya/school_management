import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import NavBar from "./component/NavBar";
import FooteR from "./component/Footer";
import Register from "./pages/Register";


// Admin
import AdminLayout from "./pages/Admin/AdminLayout";
import Students from "./pages/Admin/Students";
import Teachers from "./pages/Admin/Teachers";
import ClassOverview from "./pages/Admin/Classes";
import Timetable from "./pages/Admin/Timetable";
import Attendance from "./pages/Admin/Attendance";
import Exams from "./pages/Admin/Result";
import Announcements from "./pages/Admin/Announcement";
import StudentForm from "./pages/Admin/StudentForm";
import TeacherForm from "./pages/Admin/TeacherForm";
import ClassForm from "./pages/Admin/ClassForm";
import TimetableForm from "./pages/Admin/TimetableForm";
import AnnouncementForm from "./pages/Admin/AnnouncementForm";

// Teacher
import TeacherDashboard from "./pages/Teacher/Dashboard";
import TeacherStudents from "./pages/Teacher/Studentslist";
import TeacherAttendance from "./pages/Teacher/Attendance";
import TeacherResults from "./pages/Teacher/Exam";
import TeacherHomework from "./pages/Teacher/Homework";
import TeacherTimetable from "./pages/Teacher/Timetable";

// Student
import StudentDashboard from "./pages/Student/Dashboard";

// Auth
import ProtectedRoute from "./pages/ProtectedRoute";

function Layout() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/";

  return (
    <>
      {!isLoginPage && <NavBar />}

      <Routes>
        {/* LOGIN */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register/>} />


        {/* ================= ADMIN ================= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Students />} />
          <Route path="students" element={<Students />} />
          <Route path="students/new" element={<StudentForm />} />
          <Route path="students/:id/edit" element={<StudentForm />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="teachers/new" element={<TeacherForm />} />
          <Route path="teachers/:id/edit" element={<TeacherForm />} />
          <Route path="classes" element={<ClassOverview />} />
          <Route path="classes/new" element={<ClassForm />} />
          <Route path="classes/:id/edit" element={<ClassForm />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="timetable/new" element={<TimetableForm />} />
          <Route path="timetable/:id/edit" element={<TimetableForm />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="exams" element={<Exams />} />
          <Route path="announcements" element={<Announcements/>} />
          <Route path="announcements/new" element={<AnnouncementForm />} />
          <Route path="announcements/:id/edit" element={<AnnouncementForm />} />
        </Route>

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

      {!isLoginPage && <FooteR />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
