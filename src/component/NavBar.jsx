import { Container, Nav, Navbar, Button } from "react-bootstrap";
import './componentstyle.css';
import { useNavigate, useLocation } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  const isLoggedIn =
    localStorage.getItem("admin") ||
    localStorage.getItem("teacher") ||
    localStorage.getItem("student");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
   <Navbar bg="dark" variant="dark" expand="lg" className="app-navbar">
      <Container>
 
        <Navbar.Brand>School Management</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="ms-auto">
            {isLoggedIn && (
              <Button variant="outline-danger" onClick={handleLogout}>
                Log out
              </Button>
            )}
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
