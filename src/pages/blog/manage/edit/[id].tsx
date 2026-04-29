import { useEffect, useState } from 'react';
import { useParams } from 'umi';
import { message, Spin } from 'antd';
import { history } from 'umi';
import BlogLayout from '@/components/blog/Layout';
import PostForm from '@/components/blog/PostForm';
import { getPostDetail, updatePost } from '@/services/blog';
import type { Post } from '@/models/blog';

export default function EditPost() {
  const params: any = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, [params.id]);

  const loadPost = async () => {
    setLoading(true);
    try {
      const res = await getPostDetail(Number(params.id));
      setPost(res.data || null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values: Post) => {
    try {
      await updatePost(Number(params.id), values);
      message.success('Cập nhật bài viết thành công');
      history.push('/blog/manage');
    } catch (error) {
      message.error('Cập nhật bài viết thất bại');
    }
  };

  return (
    <BlogLayout>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ marginBottom: 24 }}>Sửa bài viết</h1>

        {loading ? (
          <Spin />
        ) : post ? (
          <PostForm initialValues={post} onSubmit={handleSubmit} />
        ) : (
          <div>Bài viết không tồn tại</div>
        )}
      </div>
    </BlogLayout>
  );
}