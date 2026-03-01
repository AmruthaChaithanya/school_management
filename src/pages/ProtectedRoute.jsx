import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const user = JSON.parse(localStorage.getItem(role));

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;


};

export default ProtectedRoute;