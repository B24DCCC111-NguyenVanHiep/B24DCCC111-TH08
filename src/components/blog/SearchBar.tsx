import { Input } from 'antd';
import debounce from '@/utils/debounce';

export default function SearchBar({ onSearch }: any) {
  const handleSearch = debounce((val: string) => {
    onSearch(val);
  }, 300);

  return (
    <Input.Search
      placeholder="Tìm kiếm bài viết..."
      onChange={(e) => handleSearch(e.target.value)}
      style={{ width: 300, marginBottom: 16 }}
    />
  );
}