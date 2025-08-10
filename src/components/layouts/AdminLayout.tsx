import { Layout, Menu, message, Spin } from "antd";
import {
  BarChartOutlined,
  TeamOutlined,
  UserOutlined,
  LogoutOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useState } from "react";

const { Header, Content, Sider, Footer } = Layout;

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const topMenuItems = [
    { key: "/admin/students", icon: <TeamOutlined />, label: "Student List" },
  ];

  const bottomMenuItems = [
    { key: "account", icon: <UserOutlined />, label: "Account" },
    {
      key: "logout",
      icon: isLoggingOut ? <LoadingOutlined spin /> : <LogoutOutlined />,
      label: isLoggingOut ? "Logging out..." : "Logout",
      disabled: isLoggingOut,
    },
  ];

  const handleBottomClick = async ({ key }: { key: string }) => {
    if (key === "logout" && !isLoggingOut) {
      try {
        setIsLoggingOut(true);

        const hideLoading = message.loading("Logging out...", 0);

        // Perform logout operations
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        await logout();

        hideLoading();

        navigate("/login");
        message.success("Logout successful");
      } catch (error) {
        console.error("Logout error:", error);
        message.error("Logout failed. Please try again.");
      } finally {
        setIsLoggingOut(false);
      }
    }

    if (key === "account" && !isLoggingOut) {
      navigate("/admin/account");
    }
  };

  return (
    <Layout className="h-screen">
      {/* Sidebar with custom flex layout */}
      <Sider width={220} className="bg-[#001529]">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="h-16 flex items-center justify-center text-white text-lg font-semibold border-b border-white/20 flex-shrink-0">
            Admin Panel
          </div>

          {/* Top menu: grows to fill available space */}
          <div className="flex-1 overflow-auto">
            <Menu
              theme="dark"
              mode="inline"
              selectedKeys={[location.pathname]}
              onClick={({ key }) => navigate(key)}
              items={topMenuItems}
              className="bg-transparent border-0"
              disabled={isLoggingOut}
            />
          </div>

          {/* Bottom menu: stays at bottom */}
          <div className="flex-shrink-0 border-t border-white/20">
            <Menu
              theme="dark"
              mode="inline"
              selectable={false}
              onClick={handleBottomClick}
              items={bottomMenuItems}
              className="bg-transparent border-0"
            />
          </div>
        </div>
      </Sider>

      {/* Main area */}
      <Layout>
        <Header className="bg-[#002140] !text-white h-16 flex items-center px-5">
          {isLoggingOut && (
            <div className="flex items-center gap-2">
              <Spin size="small" />
              <span>Logging out...</span>
            </div>
          )}
        </Header>

        <Content className="p-6 bg-gray-100">
          <Outlet />
        </Content>

        <Footer className="text-center">Enrollment System ©2025</Footer>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
