// import React, { useEffect, useState } from "react";
// import { Container, Nav, Navbar, Button } from "react-bootstrap";
// import { useNavigate, useLocation } from "react-router-dom";

// const NavBar = () => {
//   const navigate = useNavigate();
//     const location = useLocation();
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//  if (location.pathname.startsWith("/admin")) {
//     return null;
//   }
//   // check login status from localStorage
//   useEffect(() => {
//     const admin = localStorage.getItem("admin");
//     const teacher = localStorage.getItem("teacher");
//     const student = localStorage.getItem("student");

   
//     if (admin || teacher || student) {
//       setIsLoggedIn(true);
//     } else {
//       setIsLoggedIn(false);
//     }
//   }, [location.pathname]); // re-check on route change

//   const handleLogin = () => {
//     navigate("/");
//   };

//   const handleLogout = () => {
//     localStorage.clear();
//     setIsLoggedIn(false);
//     navigate("/login");
//   };

//   return (
    // <Navbar variant="dark" className="app-navbar" expand="lg">
    //   <Container>
    //     {/* App Name */}
    //     <Navbar.Brand style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
    //       School Management
    //     </Navbar.Brand>

    //     <Navbar.Toggle aria-controls="basic-navbar-nav" />
    //     <Navbar.Collapse id="basic-navbar-nav">
          
    //       {/* Left links */}
    //       <Nav className="me-auto">
    //         <Nav.Link onClick={() => navigate("/")}>Home</Nav.Link>

    //         {isLoggedIn && (
    //           <Nav.Link onClick={() => navigate("/dashboard")}>
    //             Dashboard
    //           </Nav.Link>
    //         )}
    //       </Nav>

    //       {/* Right buttons */}
    //       <Nav>
    //         {!isLoggedIn ? (
    //           <Button variant="outline-light" onClick={handleLogin}>
    //             Login
    //           </Button>
    //         ) : (
    //           <Button variant="outline-danger" onClick={handleLogout}>
    //             Logout
    //           </Button>
    //         )}
    //       </Nav>

    //     </Navbar.Collapse>
    //   </Container>
    // </Navbar>
//   );
// };

// export default NavBar;



import { Container, Nav, Navbar, Button } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔴 Hide navbar on admin pages
  if (location.pathname.startsWith("/admin")) {
    return null;
  }

  // ✅ Direct login check (NO useEffect)
  const isLoggedIn =
    localStorage.getItem("admin") ||
    localStorage.getItem("teacher") ||
    localStorage.getItem("student");

  const handleLogin = () => {
    navigate("/");
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
   <Navbar bg="dark" variant="dark" expand="lg" className="app-navbar">
      <Container>
        {/* App Name */}
        <Navbar.Brand
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          School Management
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          
          {/* Left links */}
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate("/")}>Home</Nav.Link>

            {isLoggedIn && (
              <Nav.Link onClick={() => navigate("/dashboard")}>
                Dashboard
              </Nav.Link>
            )}
          </Nav>

          {/* Right buttons */}
          <Nav>
            {!isLoggedIn ? (
              <Button variant="outline-light" onClick={handleLogin}>
                Login
              </Button>
            ) : (
              <Button variant="outline-danger" onClick={handleLogout}>
                Logout
              </Button>
            )}
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
