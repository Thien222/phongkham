import { Layout, Space, Typography } from 'antd';

const { Header } = Layout;

export function AppHeaderBar() {
  const today = new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
  return (
    <Header style={{ background: 'transparent', padding: '0 16px' }}>
      <Space style={{ width: '100%', justifyContent: 'space-between' }}>
        <Typography.Title level={4} style={{ margin: 0 }}>Dashboard</Typography.Title>
        <Typography.Text>{today}</Typography.Text>
      </Space>
    </Header>
  );
}


