import { Navigate, Route, Routes } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import ProtectedRoute from "./routes/ProtectedRoute";

import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/AdminDashboard";
import Employees from "./pages/admin/Employees";
import Tasks from "./pages/admin/Tasks";

import EmployeeDashboard from "./pages/employee/EmployeeDashboard";

const App = () => {
  return (
    <Routes>
      {/* ==================== AUTH ROUTES ==================== */}

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* ==================== ADMIN ROUTES ==================== */}

      <Route
        element={<ProtectedRoute allowedRoles={["admin"]} />}
      >
        <Route element={<AdminLayout />}>
          <Route
            path="/admin/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/admin/employees"
            element={<Employees />}
          />

          <Route
            path="/admin/tasks"
            element={<Tasks />}
          />
        </Route>
      </Route>

      {/* ==================== EMPLOYEE ROUTES ==================== */}

      <Route
        element={
          <ProtectedRoute allowedRoles={["employee"]} />
        }
      >
        <Route
          path="/employee/dashboard"
          element={<EmployeeDashboard />}
        />
      </Route>

      {/* ==================== UNKNOWN ROUTES ==================== */}

      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
};

export default App;