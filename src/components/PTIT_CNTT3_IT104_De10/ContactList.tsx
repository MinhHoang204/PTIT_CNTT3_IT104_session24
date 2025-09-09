import React, { useState } from "react";
import { Table, Button, Modal, Pagination } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { Contact } from "./types";

interface Props {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (id: string) => void;
}

const ContactList: React.FC<Props> = ({ contacts, onEdit, onDelete }) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = () => {
    if (deleteId) {
      onDelete(deleteId);
      setDeleteId(null);
    }
  };

  const columns = [
    { title: "Tên liên hệ", dataIndex: "name", key: "name" },
    { title: "Số điện thoại", dataIndex: "phone", key: "phone" },
    {
      title: "Hành động",
      key: "action",
      render: (_: any, record: Contact) => (
        <>
          <Button
            type="primary"
            icon={<EditOutlined />}
            style={{ marginRight: 8 }}
            onClick={() => onEdit(record)}
          >
            Sửa
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => setDeleteId(record.id)}
          >
            Xóa
          </Button>
        </>
      ),
    },
  ];

  return (
    <>
      <Table
        dataSource={contacts}
        columns={columns}
        rowKey="id"
        pagination={false}
      />

      <Modal
        title="Xác nhận xóa"
        open={!!deleteId}
        onOk={handleDelete}
        onCancel={() => setDeleteId(null)}
        okText="Xóa"
        cancelText="Hủy"
        okButtonProps={{ danger: true }}
      >
        Bạn có chắc chắn muốn xóa liên hệ này không?
      </Modal>

      <div style={{ textAlign: "center", marginTop: 16 }}>
        <Pagination current={1} total={50} pageSize={10} />
      </div>
    </>
  );
};

export default ContactList;