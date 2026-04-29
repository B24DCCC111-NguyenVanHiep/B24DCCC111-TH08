import { useEffect, useState } from 'react';
import { useParams, history } from 'umi';
import { Button, Tag, Space, Divider, Spin, Empty, Row, Col } from 'antd';
import { ArrowLeftOutlined, CalendarOutlined, UserOutlined, EyeOutlined } from '@ant-design/icons';
import BlogLayout from '@/components/blog/Layout';
import MarkdownViewer from '@/components/blog/MarkdownViewer';
import { getPostDetail, increaseView, getRelatedPosts } from '@/services/blog';
import type { Post } from '@/models/blog';

export default function Detail() {
  const params: any = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPost();
  }, [params.slug]);

  const loadPost = async () => {
    setLoading(true);
    try {
      const res = await getPostDetail(params.slug);
      setPost(res.data || null);

      if (res.data) {
        await increaseView(params.slug);
        const relRes = await getRelatedPosts(params.slug);
        setRelatedPosts(relRes.data);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <BlogLayout>
        <Spin />
      </BlogLayout>
    );
  }

  if (!post) {
    return (
      <BlogLayout>
        <Empty description="Bài viết không tồn tại" />
      </BlogLayout>
    );
  }

  return (
    <BlogLayout>
      <Button
        type="text"
        icon={<ArrowLeftOutlined />}
        onClick={() => history.push('/blog')}
        style={{ marginBottom: 24 }}
      >
        Quay lại
      </Button>

      <article style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ marginBottom: 16 }}>{post.title}</h1>

          <Space direction="vertical" style={{ width: '100%', gap: 12 }}>
            <div style={{ display: 'flex', gap: 24, fontSize: 14, color: '#666' }}>
              <span>
                <UserOutlined /> {post.author}
              </span>
              <span>
                <CalendarOutlined /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}
              </span>
              <span>
                <EyeOutlined /> {post.views} lượt xem
              </span>
            </div>

            <div>
              {post.tags.map((tag) => (
                <Tag key={tag} color="blue">
                  {tag}
                </Tag>
              ))}
            </div>
          </Space>
        </div>

        {/* Thumbnail */}
        <img
          src={post.thumbnail}
          alt={post.title}
          style={{
            width: '100%',
            height: 400,
            objectFit: 'cover',
            borderRadius: 8,
            marginBottom: 32,
          }}
        />

        {/* Content */}
        <div
          style={{
            fontSize: 16,
            lineHeight: 1.8,
            marginBottom: 32,
          }}
        >
          <MarkdownViewer content={post.content} />
        </div>

        <Divider />

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ marginBottom: 24 }}>Bài viết liên quan</h2>
            <Row gutter={[24, 24]}>
              {relatedPosts.map((p) => (
                <Col key={p.id} xs={24} sm={12} lg={8}>
                  <div
                    style={{
                      padding: 16,
                      border: '1px solid #f0f0f0',
                      borderRadius: 8,
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                    onClick={() => history.push(`/blog/${p.slug}`)}
                  >
                    <h4>{p.title}</h4>
                    <p style={{ color: '#999', fontSize: 12 }}>{p.description}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        )}
      </article>
    </BlogLayout>
  );
}