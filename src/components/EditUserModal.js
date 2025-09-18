import React, { useEffect } from "react";
import { Modal, Form, Input, Button } from "antd";

const EditUserModal = ({ open, user, onCancel, onSave }) => {
  const [form] = Form.useForm();

  // ✅ Reset + set values whenever modal opens or user changes
  useEffect(() => {
    if (open && user) {
      form.resetFields();
      form.setFieldsValue({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        website: user.website || "",
      });
    }
  }, [open, user, form]);

  const onFinish = (values) => {
    // return the merged user to parent
    onSave({ ...user, ...values });
  };

  return (
    <Modal
      title="Edit User"
      open={open}                
      onCancel={onCancel}
      onOk={() => form.submit()}  
      destroyOnClose
      maskClosable={false}
    >
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item label="Name" name="name" rules={[{ required: true, message: "Please enter name" }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Email" name="email" rules={[{ type: "email", required: true, message: "Enter valid email" }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Phone" name="phone">
          <Input />
        </Form.Item>
        <Form.Item label="Website" name="website">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditUserModal;
