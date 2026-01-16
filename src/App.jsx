// App.jsx
import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/auth/protectedRoute";
import AdminRoute from "./components/auth/AdminRoute";
import EmployeeRoute from "./components/auth/EmployeeRoute";
import Login from "./pages/login";
import Unauthorized from "./pages/Unauthorized";
import AdminDash from "./pages/AdminDash";
import EmployeeDash from "./pages/EmployeeDash";
import Layout from "./components/layouts/DashLayout";
import MyProfile from "./pages/MyProfile";
import AddEmployee from "./components/NewEmplyee";
import EmployeesDirectoryPage from "./pages/EmployeesDirectoryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          {/* Admin-only routes */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminDash />} />
            <Route path="/admin/employees-directory" element={<EmployeesDirectoryPage />} />
            <Route path="/admin/profile" element={<MyProfile />} />
            <Route path="/admin/add-employee" element={<AddEmployee />} />
          </Route>

          {/* Employee-only routes */}
          <Route element={<EmployeeRoute />}>
            <Route path="/employee" element={<EmployeeDash />} />
            <Route path="/employee/employees-directory" element={<EmployeesDirectoryPage />} />
            <Route path="/employee/profile" element={<MyProfile />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
