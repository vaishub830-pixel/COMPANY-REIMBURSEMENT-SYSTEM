import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Login
import Login from "./Login";
import AdminLogin from "./admin/AdminLogin";

// Layouts
import AdminLayout from "./components/AdminLayout";
import EmployeeLayout from "./components/EmployeeLayout";

// Admin Pages
import AdminDashboard from "./admin/AdminDashboard";
import AdminRequests from "./admin/AdminRequests";
import AdminEmployees from "./admin/AdminEmployees";
import AdminMessages from "./admin/AdminMessages";
import AdminAnalytics from "./admin/AdminAnalytics";
import AdminNotifications from "./admin/AdminNotifications";
import AdminSettings from "./admin/AdminSettings";

// Employee Pages
import EmployeeDashboard from "./employee/EmployeeDashboard";
import EmployeeRequests from "./employee/EmployeeRequests";
import NewRequest from "./employee/NewRequest";
import EmployeeMessages from "./employee/EmployeeMessages";
import EmployeeProfile from "./employee/EmployeeProfile";
import EmployeeNotifications from "./employee/EmployeeNotifications";
import EmployeeSettings from "./employee/EmployeeSettings";

// ==========================================
// ROOT REDIRECTION
// ==========================================

function RootRedirect() {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role === "ADMIN") {
    return <Navigate to="/admin" replace />;
  }

  if (role === "EMPLOYEE") {
    return <Navigate to="/employee" replace />;
  }

  return <Navigate to="/login" replace />;
}

// ==========================================
// APP ROUTES
// ==========================================

function AppRoutes() {
  return (
    <Routes>

      {/* =========================================
          ROOT
          ========================================= */}
      <Route
        path="/"
        element={<RootRedirect />}
      />

      {/* =========================================
          EMPLOYEE LOGIN
          ========================================= */}
      <Route
        path="/login"
        element={<Login />}
      />

      {/* =========================================
          ADMIN LOGIN
          ========================================= */}
      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      {/* =========================================
          ADMIN PROTECTED ROUTES
          ========================================= */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* /admin */}
        <Route
          index
          element={<AdminDashboard />}
        />

        {/* /admin/requests */}
        <Route
          path="requests"
          element={<AdminRequests />}
        />

        {/* /admin/employees */}
        <Route
          path="employees"
          element={<AdminEmployees />}
        />

        {/* /admin/messages */}
        <Route
          path="messages"
          element={<AdminMessages />}
        />

        {/* /admin/analytics */}
        <Route
          path="analytics"
          element={<AdminAnalytics />}
        />

        {/* /admin/notifications */}
        <Route
          path="notifications"
          element={<AdminNotifications />}
        />

        {/* /admin/settings */}
        <Route
          path="settings"
          element={<AdminSettings />}
        />
      </Route>

      {/* =========================================
          EMPLOYEE PROTECTED ROUTES
          ========================================= */}
      <Route
        path="/employee"
        element={
          <ProtectedRoute allowedRole="EMPLOYEE">
            <EmployeeLayout />
          </ProtectedRoute>
        }
      >
        {/* /employee */}
        <Route
          index
          element={<EmployeeDashboard />}
        />

        {/* /employee/requests */}
        <Route
          path="requests"
          element={<EmployeeRequests />}
        />

        {/* /employee/new-request */}
        <Route
          path="new-request"
          element={<NewRequest />}
        />

        {/* /employee/messages */}
        <Route
          path="messages"
          element={<EmployeeMessages />}
        />

        {/* /employee/profile */}
        <Route
          path="profile"
          element={<EmployeeProfile />}
        />

        {/* /employee/notifications */}
        <Route
          path="notifications"
          element={<EmployeeNotifications />}
        />

        {/* /employee/settings */}
        <Route
          path="settings"
          element={<EmployeeSettings />}
        />
      </Route>

      {/* =========================================
          UNKNOWN ROUTE
          ========================================= */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />

    </Routes>
  );
}

// ==========================================
// APP
// ==========================================

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;