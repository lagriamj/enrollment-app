import { Button, Form, Input, Select, message, notification } from "antd";
import { emailRule, passwordRule, requiredRule } from "../../utils/formRules";
import { register } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: RegisterForm) => {
    setLoading(true);
    try {
      const response = await register(values);
      if (response?.status === 200) {
        notification.success({
          message: "Success",
          description: response.data.message || "Registered successfully",
          placement: "topRight",
        });
        navigate("/login");
      } else {
        notification.error({
          message: "Registration Failed",
          description: response?.data?.message || "Please try again.",
          placement: "topRight",
        });
      }

      navigate("/login");
    } catch (error: any) {
      // Axios errors
      notification.error({
        message: "Server Error",
        description:
          error?.response?.data?.message || "An unexpected error occurred.",
        placement: "topRight",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-green-800">
        Register
      </h2>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item name="name" label="Full Name" rules={requiredRule}>
          <Input size="large" />
        </Form.Item>

        <Form.Item name="email" label="Email" rules={emailRule}>
          <Input size="large" />
        </Form.Item>

        <Form.Item name="password" label="Password" rules={passwordRule}>
          <Input.Password size="large" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            className="bg-green-800 hover:bg-green-700"
            loading={loading}
          >
            Register
          </Button>
        </Form.Item>

        <Form.Item className="text-center">
          Already have an account?{" "}
          <a href="/login" className="text-green-800 hover:underline">
            Login
          </a>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Register;
