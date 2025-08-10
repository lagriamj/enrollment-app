import { Layout } from "antd";
import { Outlet } from "react-router-dom";

const { Header, Content, Footer } = Layout;

const ParentLayout = () => {
  return (
    <Layout>
      <Header style={{ color: "white" }}>Parent Portal</Header>
      <Content style={{ padding: "24px" }}>
        <Outlet />
      </Content>
      <Footer style={{ textAlign: "center" }}>Enrollment System ©2025</Footer>
    </Layout>
  );
};

export default ParentLayout;
