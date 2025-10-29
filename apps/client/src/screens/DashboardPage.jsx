import { Card, Col, Row, Space, Statistic, Typography } from 'antd';

export function DashboardPage() {
  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Row gutter={16}>
        <Col span={6}><Card><Statistic title="Tổng bệnh nhân" value={13} /></Card></Col>
        <Col span={6}><Card><Statistic title="Tổng kho hàng" value={8} /></Card></Col>
        <Col span={6}><Card><Statistic title="Khúc xạ hôm nay" value={8} /></Card></Col>
        <Col span={6}><Card><Statistic title="Doanh thu tháng" value={0} suffix="đ" /></Card></Col>
      </Row>
      <Card title="Thao tác nhanh">
        <Row gutter={12}>
          <Col span={6}><Card hoverable>Thêm bệnh nhân</Card></Col>
          <Col span={6}><Card hoverable>Đo khúc xạ</Card></Col>
          <Col span={6}><Card hoverable>Khám bệnh</Card></Col>
          <Col span={6}><Card hoverable>Kiểm kê kho</Card></Col>
        </Row>
      </Card>
      <Card title="Hoạt động gần đây">
        <Typography.Text type="secondary">Bệnh nhân mới đăng ký...</Typography.Text>
      </Card>
    </Space>
  );
}


