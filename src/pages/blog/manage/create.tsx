import { message } from 'antd';
import { history } from 'umi';
import BlogLayout from '@/components/blog/Layout';
import PostForm from '@/components/blog/PostForm';
import { createPost } from '@/services/blog';
import type { Post } from '@/models/blog';

export default function CreatePost() {
  const handleSubmit = async (values: Post) => {
    try {
      await createPost(values);
      message.success('Tạo bài viết thành công');
      history.push('/blog/manage');
    } catch (error) {
      message.error('Tạo bài viết thất bại');
    }
  };

  return (
    <BlogLayout>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ marginBottom: 24 }}>Tạo bài viết mới</h1>
        <PostForm onSubmit={handleSubmit} />
      </div>
    </BlogLayout>
  );
}