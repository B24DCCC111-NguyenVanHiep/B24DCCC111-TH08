import { Menu } from 'antd';
import { history, useLocation } from 'umi';

export default function Header() {
  const location = useLocation();

  const getKey = () => {
    if (location.pathname.startsWith('/blog/manage')) return 'manage';
    if (location.pathname.startsWith('/blog/tags')) return 'tags';
    if (location.pathname.startsWith('/blog/about')) return 'about';
    return 'home';
  };

  return (
    <Menu
      mode="horizontal"
      selectedKeys={[getKey()]}
      style={{ marginBottom: 20 }}
    >
      <Menu.Item key="home" onClick={() => history.push('/blog')}>
        Trang chủ
      </Menu.Item>

      <Menu.Item key="about" onClick={() => history.push('/blog/about')}>
        Giới thiệu
      </Menu.Item>

      <Menu.Item key="manage" onClick={() => history.push('/blog/manage')}>
        Quản lý
      </Menu.Item>

      <Menu.Item key="tags" onClick={() => history.push('/blog/tags')}>
        Tags
      </Menu.Item>
    </Menu>
  );
}