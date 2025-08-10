import { useState } from "react";
import { Form, Input, Button, DatePicker, Card, message } from "antd";
import type { Dayjs } from "dayjs";
import { submitEnrollmentForm } from "../../services/enrollmentService";

const { Item } = Form;

interface EnrollmentFormValues {
  child_name: string;
  birthday: Dayjs;
  lrn: string;
  parent_name: string;
  parent_contact: string;
  parent_email: string;
  parent_relationship: string;
}

const EnrollmentForm: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: EnrollmentFormValues) => {
    setLoading(true);
    try {
      const payload = {
        ...values,
        birthday: values.birthday.format("YYYY-MM-DD"),
      };

      await submitEnrollmentForm(payload);

      message.success("Enrollment submitted successfully!");
      form.resetFields();
    } catch (error) {
      console.error(error);
      message.error("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card title="Enrollment Form" style={{ maxWidth: 600, margin: "auto" }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{}}
      >
        <Item
          label="Name of Child"
          name="name"
          rules={[{ required: true, message: "Please enter child’s name" }]}
        >
          <Input />
        </Item>

        <Item
          label="Birthday"
          name="birthday"
          rules={[{ required: true, message: "Please select birthday" }]}
        >
          <DatePicker style={{ width: "100%" }} />
        </Item>

        <Item
          label="LRN / Student ID"
          name="lrn"
          rules={[{ required: true, message: "Please enter LRN or ID" }]}
        >
          <Input />
        </Item>

        <Item
          label="Parent Name"
          name="parent_name"
          rules={[{ required: true, message: "Please enter parent’s name" }]}
        >
          <Input />
        </Item>

        <Item
          label="Parent Contact Number"
          name="parent_contact_number"
          rules={[{ required: true, message: "Please enter contact number" }]}
        >
          <Input />
        </Item>

        <Item
          label="Parent Email"
          name="parent_email"
          rules={[
            { required: true, message: "Please enter email" },
            { type: "email", message: "Please enter a valid email" },
          ]}
        >
          <Input />
        </Item>

        <Item
          label="Relationship to Child"
          name="parent_relationship"
          rules={[{ required: true, message: "Please enter relationship" }]}
        >
          <Input />
        </Item>

        <Item>
          <Button type="primary" htmlType="submit" loading={loading}  block>
            Submit Enrollment
          </Button>
        </Item>
      </Form>
    </Card>
  );
};

export default EnrollmentForm;
