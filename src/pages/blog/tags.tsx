import { useEffect, useState } from 'react';
import { Table, Button, Input, Modal, Form, message, Space, Popconfirm, Spin } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import BlogLayout from '@/components/blog/Layout';
import { getTags, createTag, updateTag, deleteTag } from '@/services/blog';
import type { Tag, CreateTagDTO } from '@/models/blog';

export default function Tags() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<Tag | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadTags();
  }, []);

  const loadTags = async () => {
    setLoading(true);
    try {
      const res = await getTags();
      setTags(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (tag?: Tag) => {
    if (tag) {
      setEditingTag(tag);
      form.setFieldsValue({ name: tag.name });
    } else {
      setEditingTag(null);
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTag(null);
    form.resetFields();
  };

  const handleSubmit = async (values: CreateTagDTO) => {
    try {
      if (editingTag) {
        await updateTag(editingTag.id, values);
        message.success('Cập nhật thẻ thành công');
      } else {
        await createTag(values);
        message.success('Tạo thẻ thành công');
      }
      handleCloseModal();
      loadTags();
    } catch (error) {
      message.error('Thao tác thất bại');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTag(id);
      message.success('Xóa thẻ thành công');
      loadTags();
    } catch (error) {
      message.error('Xóa thẻ thất bại');
    }
  };

  const columns = [
    {
      title: 'Thẻ',
      dataIndex: 'name',
      key: 'name',
      width: '60%',
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: Tag) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
          >
            Sửa
          </Button>
          <Popconfirm
            title="Xóa thẻ này?"
            onConfirm={() => handleDelete(record.id)}
          >
            <Button danger type="link" icon={<DeleteOutlined />}>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <BlogLayout>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ marginBottom: 24 }}>Quản lý thẻ</h1>

        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => handleOpenModal()}
          style={{ marginBottom: 24 }}
        >
          Thêm thẻ
        </Button>
      </div>

      <Spin spinning={loading}>
        <Table
          columns={columns}
          dataSource={tags}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Spin>

      <Modal
        title={editingTag ? 'Sửa thẻ' : 'Thêm thẻ mới'}
        visible={isModalOpen}
        onOk={() => form.submit()}
        onCancel={handleCloseModal}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item
            label="Tên thẻ"
            name="name"
            rules={[{ required: true, message: 'Vui lòng nhập tên thẻ' }]}
          >
            <Input placeholder="Nhập tên thẻ" />
          </Form.Item>
        </Form>
      </Modal>
    </BlogLayout>
  );
}