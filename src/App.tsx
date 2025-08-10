import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";

import AuthLayout from "./components/layouts/AuthLayout";
import ParentLayout from "./components/layouts/ParentLayout";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import EnrollmentPage from "./pages/parent/EnrollmentPage";
import Dashboard from "./pages/admin/Dashboard";
import { useAuth } from "./contexts/AuthContext";
import { Spin } from "antd";
import AdminLayout from "./components/layouts/AdminLayout";

const RootRedirect = () => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <Spin
        tip="Loading..."
        style={{ display: "block", textAlign: "center", marginTop: "50px" }}
      />
    );
  }

  if (isAuthenticated) {
    if (user?.role === "admin") {
      return <Navigate to="/admin/students" replace />;
    } else if (user?.role === "parent") {
      return <Navigate to="/enrollment" replace />;
    } else {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          {/* Public Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Parent Routes */}
          <Route element={<ProtectedRoute role="parent" />}>
            <Route element={<ParentLayout />}>
              <Route path="/enrollment" element={<EnrollmentPage />} />
            </Route>
          </Route>

          {/* Admin Routes */}
          <Route element={<ProtectedRoute role="admin" />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/students" element={<Dashboard />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
