import { useEffect, useState } from 'react';
import { Row, Col, Empty, Spin } from 'antd';
import BlogLayout from '@/components/blog/Layout';
import PostCard from '@/components/blog/PostCard';
import Pagination from '@/components/blog/Pagination';
import SearchBar from '@/components/blog/SearchBar';
import TagFilter from '@/components/blog/TagFilter';
import { getPosts } from '@/services/blog';
import type { Post } from '@/models/blog';

export default function BlogHome() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  const pageSize = 9;

  useEffect(() => {
    loadPosts();
  }, [page, keyword, selectedTag]);

  const loadPosts = async () => {
    setLoading(true);
    try {
      const res = await getPosts({
        keyword,
        tag: selectedTag,
        page,
        pageSize,
      });
      setPosts(res.data.filter((p: Post) => p.status === 'published'));
      setTotal(res.total);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value: string) => {
    setKeyword(value);
    setPage(1);
  };

  const handleTagFilter = (tag: string) => {
    setSelectedTag((prev) => (prev === tag ? '' : tag));
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo(0, 0);
  };

  return (
    <BlogLayout>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ marginBottom: 24 }}>Blog của tôi</h1>

        <SearchBar onSearch={handleSearch} />

        <div style={{ marginBottom: 24 }}>
          <h3>Lọc theo thẻ:</h3>
          <TagFilter onChange={handleTagFilter} />
        </div>
      </div>

      <Spin spinning={loading}>
        {posts.length === 0 ? (
          <Empty description="Không có bài viết nào" style={{ marginTop: 50 }} />
        ) : (
          <>
            <Row gutter={[24, 24]}>
              {posts.map((post) => (
                <Col key={post.id} xs={24} sm={12} lg={8}>
                  <PostCard post={post} />
                </Col>
              ))}
            </Row>

            <Pagination
              current={page}
              pageSize={pageSize}
              total={total}
              onChange={handlePageChange}
            />
          </>
        )}
      </Spin>
    </BlogLayout>
  );
}