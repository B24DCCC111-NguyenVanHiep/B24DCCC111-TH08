import { Pagination as AntPagination } from 'antd';

export default function Pagination({
  current,
  pageSize,
  total,
  onChange,
}: {
  current: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}) {
  return (
    <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center' }}>
      <AntPagination
        current={current}
        pageSize={pageSize}
        total={total}
        onChange={onChange}
        showSizeChanger={false}
        responsive
      />
    </div>
  );
}