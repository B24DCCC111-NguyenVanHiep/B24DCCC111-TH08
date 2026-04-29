import Header from './Header';

export default function BlogLayout({ children }: any) {
  return (
    <div>
      <Header />

      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: 24,
        }}
      >
        {children}
      </div>
    </div>
  );
}