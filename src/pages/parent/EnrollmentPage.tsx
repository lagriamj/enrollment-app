import EnrollmentForm from "../../components/forms/EnrollmentForm";
import { Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const EnrollmentPage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      message.success("Logout successful");
      navigate("/login");
    } catch {
      message.error("Logout failed");
    }
  };
  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Enroll Your Child</h1>
        <Button type="primary" danger onClick={handleLogout}>
          Logout
        </Button>
      </div>
      <EnrollmentForm />
    </div>
  );
};

export default EnrollmentPage;
