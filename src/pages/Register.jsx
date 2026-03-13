import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { api } from "../api/axios";
import "./RegisterStyle.css";

const Register = () => {
  const [role, setRole] = useState("student");
  const [form, setForm] = useState({});
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    api.get("/classes").then(res => setClasses(res.data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (role === "student") {
      if (!form.name || !form.registerNum || !form.parent || !form.classId) {
        return "All student fields are required";
      }
    }

    if (role === "teacher") {
      if (!form.name || !form.phone) {
        return "Name and phone are required";
      }
    }

    if (role === "admin") {
      if (!form.username || !form.password) {
        return "Username and password are required";
      }
    }

    return "";
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      if (role === "student") {
        await api.post("/students", {
          name: form.name,
          registerNum: Number(form.registerNum),
          parent: form.parent,
          classId: Number(form.classId),
          age: Number(form.age || 0)
        });
      }

      if (role === "teacher") {
        await api.post("/teachers", {
          name: form.name,
          phone: form.phone,
          subject: form.subject || "",
          classId: Number(form.classId || 0)
        });
      }

      if (role === "admin") {
        await api.post("/users", {
          username: form.username,
          password: form.password,
          role: "admin"
        });
      }

      setSuccess("Registration successful!");
      setTimeout(() => navigate("/"), 1500);

    } catch {
      setError("Registration failed");
    }
  };

  return (
    <Container className="register-page">
      <Card className="register-card">
        <h3>Register</h3>

        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <div className="card-body">
          <Form className="register-form" onSubmit={handleRegister}>
          <Form.Group className="mb-3">
            <Form.Label>Register As</Form.Label>
            <Form.Select value={role} onChange={e => setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </Form.Select>
          </Form.Group>

          {/* STUDENT */}
          {role === "student" && (
            <>
              <Form.Control className="mb-2" name="name" placeholder="Student Name" onChange={handleChange} />
              <Form.Control className="mb-2" name="registerNum" placeholder="Register Number" onChange={handleChange}/>
              <Form.Control className="mb-2" name="parent" placeholder="Parent Name" onChange={handleChange} />

              <Form.Select name="classId" className="mb-3" onChange={handleChange}>
                <option value="">Select Class</option>
                {classes.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </Form.Select>
            </>
          )}

          {/* TEACHER */}
          {role === "teacher" && (
            <>
              <Form.Control className="mb-2" name="name" placeholder="Teacher Name" onChange={handleChange} />
              <Form.Control className="mb-2" name="phone" placeholder="Phone Number" onChange={handleChange} />
              <Form.Control className="mb-3" name="subject" placeholder="Subject (optional)" onChange={handleChange} />
            </>
          )}

          {/* ADMIN */}
          {role === "admin" && (
            <>
              <Form.Control className="mb-2" name="username" placeholder="Username" onChange={handleChange} />
              <Form.Control type="password" className="mb-3" name="password" placeholder="Password" onChange={handleChange} />
            </>
          )}

            <Button type="submit" className="register-btn w-100">
              Register
            </Button>

            <div className="register-actions">
              <button type="button" className="register-link" onClick={() => navigate("/") }>
                Back to Login
              </button>
              <span className="small-note">Already have an account? Login instead.</span>
            </div>
          </Form>
        </div>
      </Card>
    </Container>
  );
};

export default Register;
