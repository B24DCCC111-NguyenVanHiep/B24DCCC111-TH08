import { Form, Input, Button, Select, Space, Card } from 'antd';
import { useEffect, useState } from 'react';
import type { Post } from '@/models/blog';
import { getTags } from '@/services/blog';

interface PostFormProps {
  onSubmit: (values: Post) => Promise<void> | void;
  initialValues?: Partial<Post>;
  loading?: boolean;
}

export default function PostForm({
  onSubmit,
  initialValues,
  loading = false,
}: PostFormProps) {
  const [form] = Form.useForm();
  const [tags, setTags] = useState<any[]>([]);

  useEffect(() => {
    getTags().then((res) => setTags(res.data || []));
  }, []);

  useEffect(() => {
    if (initialValues) {
      form.setFieldsValue({
        title: initialValues.title,
        slug: initialValues.slug,
        description: initialValues.description,
        content: initialValues.content,
        thumbnail: initialValues.thumbnail,
        tags: initialValues.tags,
        status: initialValues.status || 'draft',
        author: initialValues.author,
      });
    }
  }, [initialValues, form]);

  const handleFinish = async (values: any) => {
    await onSubmit({
      id: initialValues?.id || 0,
      ...values,
    } as Post);
  };

  return (
    <Card>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={{
          status: 'draft',
          author: 'Admin',
        }}
      >
        <Form.Item
          label="Tiêu đề"
          name="title"
          rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
        >
          <Input placeholder="Nhập tiêu đề bài viết" />
        </Form.Item>

        <Form.Item
          label="Slug"
          name="slug"
          rules={[{ required: true, message: 'Vui lòng nhập slug' }]}
        >
          <Input placeholder="slug-bai-viet" />
        </Form.Item>

        <Form.Item
          label="Tóm tắt"
          name="description"
          rules={[{ required: true, message: 'Vui lòng nhập tóm tắt' }]}
        >
          <Input.TextArea rows={2} placeholder="Mô tả ngắn gọn về bài viết" />
        </Form.Item>

        <Form.Item
          label="Ảnh đại diện (URL)"
          name="thumbnail"
          rules={[{ required: true, message: 'Vui lòng nhập URL ảnh' }]}
        >
          <Input placeholder="https://example.com/image.jpg" />
        </Form.Item>

        <Form.Item
          label="Nội dung"
          name="content"
          rules={[{ required: true, message: 'Vui lòng nhập nội dung' }]}
        >
          <Input.TextArea rows={10} placeholder="Nhập nội dung bài viết (Markdown)" />
        </Form.Item>

        <Form.Item
          label="Thẻ"
          name="tags"
          rules={[{ required: true, message: 'Vui lòng chọn ít nhất một thẻ' }]}
        >
          <Select
            mode="multiple"
            placeholder="Chọn hoặc nhập thẻ"
            options={tags.map((tag) => ({ label: tag.name, value: tag.name }))}
            allowClear
          />
        </Form.Item>

        <Form.Item
          label="Trạng thái"
          name="status"
          rules={[{ required: true }]}
        >
          <Select
            options={[
              { label: 'Nháp', value: 'draft' },
              { label: 'Đã đăng', value: 'published' },
            ]}
          />
        </Form.Item>

        <Form.Item label="Tác giả" name="author">
          <Input placeholder="Tên tác giả" />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>
              {initialValues?.id ? 'Cập nhật' : 'Tạo mới'}
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}