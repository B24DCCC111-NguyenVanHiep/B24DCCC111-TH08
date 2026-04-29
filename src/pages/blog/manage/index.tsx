import { useEffect, useState } from 'react';
import { Button, Space, Input, Spin, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { history } from 'umi';
import BlogLayout from '@/components/blog/Layout';
import PostTable from '@/components/blog/PostTable';
import { getPosts, deletePost } from '@/services/blog';
import type { Post } from '@/models/blog';

export default function ManagePost() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  useEffect(() => {
    loadPosts();
  }, [searchValue, filterStatus]);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await getPosts({
        keyword: searchValue,
        page: 1,
        pageSize: 100,
      });

      let data = res.data;
      if (filterStatus) {
        data = data.filter((p: Post) => p.status === filterStatus);
      }

      setPosts(data);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deletePost(id);
      message.success('Xóa bài viết thành công');
      loadPosts();
    } catch (error) {
      message.error('Xóa bài viết thất bại');
    }
  };

  const handleEdit = (id: number) => {
    history.push(`/blog/manage/edit/${id}`);
  };

  const handleCreateNew = () => {
    history.push('/blog/manage/create');
  };

  const filteredPosts = posts.filter((post) => {
    const matchSearch = post.title.toLowerCase().includes(searchValue.toLowerCase());
    const matchStatus = !filterStatus || post.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <BlogLayout>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ marginBottom: 24 }}>Quản lý bài viết</h1>

        <Space direction="vertical" style={{ width: '100%', gap: 16 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleCreateNew}
            >
              Thêm bài viết
            </Button>

            <Input.Search
              placeholder="Tìm kiếm theo tiêu đề..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              style={{ width: 250 }}
            />

            <Button
              onClick={() => setFilterStatus(null)}
              type={!filterStatus ? 'primary' : 'default'}
            >
              Tất cả
            </Button>

            <Button
              onClick={() => setFilterStatus('draft')}
              type={filterStatus === 'draft' ? 'primary' : 'default'}
            >
              Nháp
            </Button>

            <Button
              onClick={() => setFilterStatus('published')}
              type={filterStatus === 'published' ? 'primary' : 'default'}
            >
              Đã đăng
            </Button>
          </div>
        </Space>
      </div>

      <Spin spinning={loading}>
        <PostTable
          data={filteredPosts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Spin>
    </BlogLayout>
  );
}