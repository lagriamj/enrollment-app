import { Button, Dropdown, Popconfirm } from "antd";
import {
  DownloadOutlined,
  EyeOutlined,
  MoreOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import type { Student } from "../types/Student";
import type { LoadingStates } from "../hooks/useStudentManagement";
import type { ColumnType } from "antd/es/table";

// Table columns configuration
export const createTableColumns = (
  openModal: (id: number) => void,
  downloadExcel: (id: number) => void,
  deleteAction: (id: number) => void,
  loadingStates: LoadingStates
): ColumnType<Student>[] => [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "LRN", dataIndex: "lrn", key: "lrn" },
  { title: "Birthday", dataIndex: "birthday", key: "birthday" },
  { title: "Parent Name", dataIndex: "parent_name", key: "parent_name" },
  {
    title: "Parent Contact",
    dataIndex: "parent_contact_number",
    key: "parent_contact_number",
  },
  { title: "Parent Email", dataIndex: "parent_email", key: "parent_email" },
  {
    title: "Parent Relationship",
    dataIndex: "parent_relationship",
    key: "parent_relationship",
  },
  {
    title: "Action",
    key: "action",
    render: (_: any, record: Student) => {
      const menuItems = [
        {
          key: "view",
          icon: <EyeOutlined />,
          label: "View",
        },
        {
          key: "download",
          icon: <DownloadOutlined />,
          label: (
            <span>
              {loadingStates.downloadingId === record.id
                ? "Downloading..."
                : "Download"}
            </span>
          ),
          disabled: loadingStates.downloadingId === record.id,
        },
        {
          key: "delete",
          icon: <DeleteOutlined />,
          label: (
            <Popconfirm
              placement="left"
              title="Are you sure to delete this student?"
              onConfirm={() => deleteAction(record.id)}
              okText="Yes"
              cancelText="No"
            >
              <span
                style={{
                  color:
                    loadingStates.deletingId === record.id ? "#999" : "#ff4d4f",
                }}
              >
                {loadingStates.deletingId === record.id
                  ? "Deleting..."
                  : "Delete"}
              </span>
            </Popconfirm>
          ),
          disabled: loadingStates.deletingId === record.id,
        },
      ];

      const handleMenuClick = ({ key }: { key: string }) => {
        switch (key) {
          case "view":
            openModal(record.id);
            break;
          case "download":
            downloadExcel(record.id);
            break;
          case "delete":
            // Delete is handled by Popconfirm
            break;
        }
      };

      return (
        <Dropdown
          menu={{
            items: menuItems,
            onClick: handleMenuClick,
          }}
          trigger={["click"]}
          placement="bottom"
        >
          <Button icon={<MoreOutlined />} />
        </Dropdown>
      );
    },
  },
];
