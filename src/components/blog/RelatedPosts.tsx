import { useEffect, useState } from 'react';
import { getPosts } from '@/services/blog';
import PostCard from './PostCard';

export default function RelatedPosts({ tags, currentId }: any) {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    getPosts({ tag: tags?.[0] }).then((res) => {
      const filtered = res.data.filter((p: any) => p.id !== currentId);
      setData(filtered.slice(0, 3));
    });
  }, [tags]);

  return (
    <div>
      <h3>Bài viết liên quan</h3>
      <div style={{ display: 'flex', gap: 10 }}>
        {data.map((item) => (
          <PostCard key={item.id} post={item} />
        ))}
      </div>
    </div>
  );
}