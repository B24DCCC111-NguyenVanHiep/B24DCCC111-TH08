import { Card, Tag, Space } from 'antd';
import { EyeOutlined, CalendarOutlined, UserOutlined } from '@ant-design/icons';
import { history } from 'umi';
import type { Post } from '@/models/blog';

export default function PostCard({ post }: { post: Post }) {
  return (
    <Card
      hoverable
      style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}
      cover={
        <img
          alt={post.title}
          src={post.thumbnail}
          style={{
            height: 200,
            objectFit: 'cover',
            cursor: 'pointer',
          }}
          onClick={() => history.push(`/blog/${post.slug}`)}
        />
      }
      onClick={() => history.push(`/blog/${post.slug}`)}
    >
      <Card.Meta
        title={
          <div
            style={{
              fontSize: 16,
              fontWeight: 600,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {post.title}
          </div>
        }
        description={
          <>
            <p
              style={{
                marginBottom: 12,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                minHeight: 44,
              }}
            >
              {post.description}
            </p>

            <Space direction="vertical" style={{ width: '100%', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#999' }}>
                <span>
                  <UserOutlined /> {post.author}
                </span>
                <span>
                  <CalendarOutlined /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  {post.tags.map((tag) => (
                    <Tag
                      key={tag}
                      color="cyan"
                      style={{ marginRight: 4, marginBottom: 4 }}
                    >
                      {tag}
                    </Tag>
                  ))}
                </div>
                <span style={{ fontSize: 12, color: '#999' }}>
                  <EyeOutlined /> {post.views}
                </span>
              </div>
            </Space>
          </>
        }
      />
    </Card>
  );
}