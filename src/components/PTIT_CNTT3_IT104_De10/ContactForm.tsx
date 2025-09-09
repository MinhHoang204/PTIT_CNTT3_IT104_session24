import React, { useEffect } from "react";
import { Contact } from "./types";
import { Form, Input, Button, Row, Col, message } from "antd";

interface Props {
  onAdd: (contact: Contact) => void;
  onUpdate: (contact: Contact) => void;
  editingContact: Contact | null;
  contacts: Contact[];
}

const ContactForm: React.FC<Props> = ({
  onAdd,
  onUpdate,
  editingContact,
  contacts,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (editingContact) {
      form.setFieldsValue({
        name: editingContact.name,
        phone: editingContact.phone,
      });
    } else {
      form.resetFields();
    }
  }, [editingContact, form]);

  const onFinish = (values: any) => {
    if (
      contacts.some(
        (c) => c.phone === values.phone && c.id !== editingContact?.id
      )
    ) {
      message.error(" Số điện thoại đã tồn tại!");
      return;
    }

    if (editingContact) {
      onUpdate({ ...editingContact, ...values });
      message.success(" Cập nhật thành công!");
    } else {
      onAdd({ id: uuidv4(), ...values });
      message.success(" Thêm liên hệ thành công!");
    }
    form.resetFields();
  };

  return (
    <Form form={form} onFinish={onFinish} layout="vertical" style={{ marginBottom: 20 }}>
      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            name="name"
            rules={[{ required: true, message: "Vui lòng nhập tên liên hệ" }]}
          >
            <Input placeholder="Tên liên hệ" />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            name="phone"
            rules={[{ required: true, message: "Vui lòng nhập số điện thoại" }]}
          >
            <Input placeholder="Số điện thoại" />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              {editingContact ? "Cập nhật" : "Thêm"}
            </Button>
          </Form.Item>
        </Col>
      </Row>
    </Form>
  );
};

export default ContactForm;