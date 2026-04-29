import { Table, Button, Space, Tag, Popconfirm } from 'antd';

export default function PostTable({ data, onEdit, onDelete }: any) {
  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'published' ? 'green' : 'orange'}>
          {status === 'published' ? 'Đã đăng' : 'Nháp'}
        </Tag>
      ),
      filters: [
        { text: 'Đã đăng', value: 'published' },
        { text: 'Nháp', value: 'draft' },
      ],
      onFilter: (value: any, record: any) => record.status === value,
    },
    {
      title: 'Views',
      dataIndex: 'views',
      key: 'views',
      sorter: (a: any, b: any) => a.views - b.views,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button type="link" onClick={() => onEdit(record.id)}>
            Sửa
          </Button>

          <Popconfirm
            title="Xoá bài viết?"
            onConfirm={() => onDelete(record.id)}
          >
            <Button danger type="link">
              Xoá
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      rowKey="id"
      pagination={{ pageSize: 5 }}
    />
  );
}