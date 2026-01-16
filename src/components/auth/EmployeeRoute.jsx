import { Navigate, Outlet } from "react-router-dom";

const EmployeeRoute = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const isAuthenticated = !!token;
  const isEmployee = role === "EMPLOYEE" || role === "employee";

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (!isEmployee) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default EmployeeRoute;
