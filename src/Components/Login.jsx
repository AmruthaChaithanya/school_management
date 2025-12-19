// import React, { useState } from "react";
// import { Container, Form, Button, Card, Alert } from "react-bootstrap";
// import { api } from "../api/axios";
// import { useNavigate } from "react-router-dom";


// const Login = () => {
//   const [role, setRole] = useState("admin");
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const navigate = useNavigate();


//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       // ADMIN LOGIN
//       if (role === "admin") {
//         const res = await api.get(
//           `/users?username=${username}&password=${password}&role=admin`
//         );
//         if (res.data.length) {
//           alert("Admin Login Successful");
//         } else {
//           setError("Invalid admin credentials");
//         }
//       }

//       // TEACHER LOGIN
//       if (role === "teacher") {
//         const res = await api.get(
//           `/teachers?name=${username}&phone=${password}`
//         );
//         if (res.data.length) {
//           alert("Teacher Login Successful");
//         } else {
//           setError("Invalid teacher credentials");
//         }
//       }

//       // STUDENT LOGIN
//       if (role === "student") {
//         const res = await api.get(
//           `/students?name=${username}&registerNum=${password}`
//         );
//         if (res.data.length) {
//           alert("Student Login Successful");
//         } else {
//           setError("Invalid student credentials");
//         }
//       }
//     } catch (err) {
//       setError("Server error");
//     }
//   };

//   return (
//     <Container className="d-flex justify-content-center mt-5">
//       <Card style={{ width: "400px" }} className="p-4 shadow">
//         <h3 className="text-center mb-3">Login</h3>

//         {error && <Alert variant="danger">{error}</Alert>}

//         <Form onSubmit={handleLogin}>
//           <Form.Group className="mb-3">
//             <Form.Label>Login As</Form.Label>
//             <Form.Select value={role} onChange={(e) => setRole(e.target.value)}>
//               <option value="admin">Admin</option>
//               <option value="teacher">Teacher</option>
//               <option value="student">Student</option>
//             </Form.Select>
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>
//               {role === "admin" ? "Username" : "Name"}
//             </Form.Label>
//             <Form.Control
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>
//               {role === "admin"
//                 ? "Password"
//                 : role === "teacher"
//                 ? "Phone"
//                 : "Register Number"}
//             </Form.Label>
//             <Form.Control
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </Form.Group>

//           <Button type="submit" className="w-100">
//             Login
//           </Button>
//         </Form>
//       </Card>
//     </Container>
//   );
// };

// export default Login;


// import React, { useState } from "react";
// import { Container, Form, Button, Card, Alert } from "react-bootstrap";
// import { useNavigate } from "react-router-dom";
// import { api } from "../api/axios";

// const Login = () => {
//   const [role, setRole] = useState("admin");
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     try {
//       // ================= ADMIN LOGIN =================
//       if (role === "admin") {
//         const res = await api.get(
//           `/users?username=${username}&password=${password}&role=admin`
//         );

//         if (res.data.length) {
//           navigate("/admin");
//         } else {
//           setError("Invalid admin credentials");
//         }
//       }

//       // ================= TEACHER LOGIN =================
//       if (role === "teacher") {
//         const res = await api.get(
//           `/teachers?name=${username}&phone=${password}`
//         );

//         if (res.data.length) {
//           const teacher = res.data[0];

//           // optional session storage
//           localStorage.setItem("teacher", JSON.stringify(teacher));

//           navigate(`/teacher/${teacher.id}`);
//         } else {
//           setError("Invalid teacher credentials");
//         }
//       }

//       // ================= STUDENT LOGIN =================
//       if (role === "student") {
//         const res = await api.get(
//           `/students?name=${username}&registerNum=${password}`
//         );

//         if (res.data.length) {
//           const student = res.data[0];

//           localStorage.setItem("student", JSON.stringify(student));

//           navigate(`/student/${student.id}`);
//         } else {
//           setError("Invalid student credentials");
//         }
//       }
//     } catch (err) {
//       setError("Server error");
//     }
//   };

//   return (
//     <Container className="d-flex justify-content-center mt-5">
//       <Card style={{ width: "400px" }} className="p-4 shadow">
//         <h3 className="text-center mb-3">Login</h3>

//         {error && <Alert variant="danger">{error}</Alert>}

//         <Form onSubmit={handleLogin}>
//           <Form.Group className="mb-3">
//             <Form.Label>Login As</Form.Label>
//             <Form.Select value={role} onChange={(e) => setRole(e.target.value)}>
//               <option value="admin">Admin</option>
//               <option value="teacher">Teacher</option>
//               <option value="student">Student</option>
//             </Form.Select>
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>{role === "admin" ? "Username" : "Name"}</Form.Label>
//             <Form.Control
//               type="text"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>
//               {role === "admin"
//                 ? "Password"
//                 : role === "teacher"
//                 ? "Phone"
//                 : "Register Number"}
//             </Form.Label>
//             <Form.Control
//               type="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </Form.Group>

//           <Button type="submit" className="w-100">
//             Login
//           </Button>
//         </Form>
//       </Card>
//     </Container>
//   );
// };

// export default Login;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { api } from "../api/axios";

const Login = () => {
  const [role, setRole] = useState("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // ===== ADMIN =====
      if (role === "admin") {
        const res = await api.get(
          `/users?username=${username}&password=${password}&role=admin`
        );

        if (res.data.length) {
          localStorage.setItem("admin", JSON.stringify(res.data[0]));
          navigate("/admin");
        } else {
          setError("Invalid admin credentials");
        }
      }

      // ===== TEACHER =====
      if (role === "teacher") {
        const res = await api.get(
          `/teachers?name=${username}&phone=${password}`
        );

        if (res.data.length) {
          const teacher = res.data[0];
          localStorage.setItem("teacher", JSON.stringify(teacher));
          navigate(`/teacher/${teacher.id}`);
        } else {
          setError("Invalid teacher credentials");
        }
      }

      // ===== STUDENT =====
      if (role === "student") {
        const res = await api.get(
          `/students?name=${username}&registerNum=${password}`
        );

        if (res.data.length) {
          const student = res.data[0];
          localStorage.setItem("student", JSON.stringify(student));
          navigate(`/student/${student.id}`);
        } else {
          setError("Invalid student credentials");
        }
      }
    } catch {
      setError("Server error");
    }
  };

  return (
    <Container className="d-flex justify-content-center mt-5">
      <Card style={{ width: "400px" }} className="p-4 shadow">
        <h3 className="text-center mb-3">Login</h3>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>Login As</Form.Label>
            <Form.Select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="admin">Admin</option>
              <option value="teacher">Teacher</option>
              <option value="student">Student</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>{role === "admin" ? "Username" : "Name"}</Form.Label>
            <Form.Control
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              {role === "admin"
                ? "Password"
                : role === "teacher"
                ? "Phone"
                : "Register Number"}
            </Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button type="submit" className="w-100">
            Login
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default Login;
