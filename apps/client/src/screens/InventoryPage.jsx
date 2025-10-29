import { Alert, Card, Col, Row, Tag } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../lib/api';

function ProductCard({ title, code, qty, price }) {
  return (
    <Card title={title} extra={<Tag color="blue">{code}</Tag>} hoverable>
      <div>Số lượng: {qty}</div>
      <div>Giá bán: {price.toLocaleString('vi-VN')}đ</div>
      <div>Trạng thái: <Tag color={qty>0? 'green':'red'}>{qty>0? 'Còn hàng':'Hết hàng'}</Tag></div>
    </Card>
  );
}

export function InventoryPage() {
  const [items, setItems] = useState([]);
  useEffect(() => { fetchProducts().then(setItems); }, []);
  const warnings = useMemo(() => {
    const now = Date.now();
    return items.filter(p => p.expiresAt && new Date(p.expiresAt).getTime() - now < 30*24*60*60*1000);
  }, [items]);
  return (
    <>
      {warnings.length > 0 && (
        <Alert type="warning" showIcon message={`Sản phẩm sắp hết hạn: ${warnings.length}`} style={{ marginBottom: 12 }} />
      )}
      <Row gutter={[12,12]}>
        {items.map(p => (
          <Col span={8} key={p.id}><ProductCard title={p.name} code={p.code} qty={p.quantity} price={p.price} /></Col>
        ))}
      </Row>
    </>
  );
}


