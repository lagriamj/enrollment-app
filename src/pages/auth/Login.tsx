import { Button, Form, Input, message, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { emailRule, passwordRule } from "../../utils/formRules";
import { useAuth } from "../../contexts/AuthContext";
import { useState } from "react";

const { Title } = Typography;

interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const onFinish = async (values: LoginForm) => {
    setLoading(true);
    try {
      const { user } = await login(values);

      if (user?.role === "admin") {
        navigate("/admin/students");
      } else if (user?.role === "parent") {
        navigate("/enrollment");
      } else {
        navigate("/unauthorized");
      }
    } catch (error) {
      message.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center w-full bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <Title level={3} className="text-center mb-6">
          Login
        </Title>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="email" label="Email" rules={emailRule}>
            <Input size="large" placeholder="Enter your email" />
          </Form.Item>
          <Form.Item name="password" label="Password" rules={passwordRule}>
            <Input.Password size=" large" placeholder="Enter your password" />
          </Form.Item>
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={loading}
            >
              Login
            </Button>
          </Form.Item>
          <Form.Item className="text-center mb-0">
            Don't have an account?{" "}
            <a href="/register" className="text-blue-500">
              Register
            </a>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Login;
