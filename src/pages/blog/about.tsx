import { Avatar, Row, Col, Space, Tag, Divider, Card } from 'antd';
import { FacebookOutlined, GithubOutlined, LinkedinOutlined, MailOutlined } from '@ant-design/icons';
import BlogLayout from '@/components/blog/Layout';

export default function About() {
  const skills = [
    'React',
    'TypeScript',
    'Node.js',
    'Umi',
    'Ant Design',
    'HTML/CSS',
    'Git',
    'REST API',
  ];

  return (
    <BlogLayout>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ marginBottom: 32, textAlign: 'center' }}>Về tôi</h1>

        <Card style={{ marginBottom: 32 }}>
          <Row gutter={[32, 32]}>
            <Col xs={24} sm={8} style={{ textAlign: 'center' }}>
              <Avatar
                size={200}
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin"
                style={{ marginBottom: 16 }}
              />
            </Col>

            <Col xs={24} sm={16}>
              <h2 style={{ marginBottom: 16 }}>Xin chào! 👋</h2>

              <p style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}>
                Tôi là một web developer đam mê công nghệ. Với kinh nghiệm làm việc với các
                công nghệ frontend và backend, tôi luôn nỗ lực để tạo ra những ứng dụng web
                chất lượng cao, có trải nghiệm người dùng tốt.
              </p>

              <p style={{ fontSize: 16, lineHeight: 1.8, marginBottom: 16 }}>
                Trên blog này, tôi chia sẻ những kiến thức, kinh nghiệm và những project thú vị
                mà tôi đã làm. Mong rằng nó sẽ hữu ích cho bạn.
              </p>

              <Space wrap style={{ marginBottom: 24 }}>
                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                  <FacebookOutlined style={{ fontSize: 24 }} />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer">
                  <GithubOutlined style={{ fontSize: 24 }} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                  <LinkedinOutlined style={{ fontSize: 24 }} />
                </a>
                <a href="mailto:email@example.com">
                  <MailOutlined style={{ fontSize: 24 }} />
                </a>
              </Space>
            </Col>
          </Row>
        </Card>

        <Divider style={{ margin: '32px 0' }} />

        <div style={{ marginBottom: 32 }}>
          <h2 style={{ marginBottom: 16 }}>Kỹ năng</h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {skills.map((skill) => (
              <Tag key={skill} color="blue" style={{ padding: '6px 12px', fontSize: 14 }}>
                {skill}
              </Tag>
            ))}
          </div>
        </div>

        <div>
          <h2 style={{ marginBottom: 16 }}>Kinh nghiệm</h2>

          <Space direction="vertical" style={{ width: '100%' }}>
            <Card>
              <h4>Frontend Developer</h4>
              <p style={{ color: '#999', marginBottom: 8 }}>2020 - Hiện tại</p>
              <p>
                Phát triển các ứng dụng web sử dụng React, TypeScript. Làm việc với Umi framework
                và Ant Design để xây dựng giao diện người dùng đẹp và mạnh mẽ.
              </p>
            </Card>

            <Card>
              <h4>Web Developer</h4>
              <p style={{ color: '#999', marginBottom: 8 }}>2018 - 2020</p>
              <p>
                Phát triển các trang web tĩnh và động. Nắm vững HTML, CSS, JavaScript và các
                framework phổ biến.
              </p>
            </Card>
          </Space>
        </div>
      </div>
    </BlogLayout>
  );
}