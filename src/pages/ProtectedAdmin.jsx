import { Navigate } from "react-router-dom";

export default function ProtectedAdmin({ children }) {
    const user = localStorage.getItem("role");
    const token = localStorage.getItem("token");
  
    if (!token || user !== "admin") {
      return <Navigate to="/login" replace />;
    }
  
    return children;
  }
  