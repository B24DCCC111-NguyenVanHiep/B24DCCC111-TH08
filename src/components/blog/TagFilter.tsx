import { useEffect, useState } from 'react';
import { Tag } from 'antd';
import { getTags } from '@/services/blog';

export default function TagFilter({ onChange }: any) {
  const [tags, setTags] = useState<any[]>([]);

  useEffect(() => {
    getTags().then((res) => setTags(res.data || []));
  }, []);

  return (
    <div style={{ marginBottom: 16 }}>
      {tags.map((tag) => (
        <Tag
          key={tag.id}
          color="blue"
          style={{ cursor: 'pointer' }}
          onClick={() => onChange(tag.name)}
        >
          {tag.name}
        </Tag>
      ))}
    </div>
  );
}