// src/components/StudentModal.tsx
import { useEffect } from "react";
import { Modal, Form, Input, DatePicker, Spin } from "antd";
import type { Student } from "../../types/Student";
import moment from "moment";
type Props = {
  open: boolean;
  onCancel: () => void;
  onSubmit: (values: any) => void;
  loading?: boolean;
  fetching?: boolean;
  student?: Student | null;
};

const StudentModal: React.FC<Props> = ({
  open,
  onCancel,
  onSubmit,
  loading,
  student,
  fetching,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (student) {
      form.setFieldsValue({
        ...student,
        birthday: moment(student.birthday),
      });
    }
  }, [student, form]);

  const handleFinish = (values: any) => {
    values.birthday = values.birthday.format("YYYY-MM-DD");
    onSubmit(values);
  };

  return (
    <Modal
      title="View & Update Student"
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={loading}
    >
      <Spin spinning={fetching}>
        <Form layout="vertical" form={form} onFinish={handleFinish}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="lrn" label="LRN" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="birthday"
            label="Birthday"
            rules={[{ required: true }]}
          >
            <DatePicker format="YYYY-MM-DD" style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="parent_name" label="Parent Name">
            <Input />
          </Form.Item>
          <Form.Item name="parent_contact_number" label="Parent Contact">
            <Input />
          </Form.Item>
          <Form.Item name="parent_email" label="Parent Email">
            <Input />
          </Form.Item>
          <Form.Item name="parent_relationship" label="Parent Relationship">
            <Input />
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  );
};

export default StudentModal;
