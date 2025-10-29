import { Button, Card, Space, Table, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { fetchInvoices } from '../lib/api';

export function InvoicesPage() {
  const [rows, setRows] = useState([]);
  useEffect(() => {
    fetchInvoices().then((list) => {
      setRows(list.map(it => ({
        key: it.id,
        code: it.code,
        date: new Date(it.createdAt).toLocaleDateString('vi-VN'),
        amount: it.total,
        status: (it.status || '').toLowerCase()
      })));
    });
  }, []);
  return (
    <Card title="Quản lý Hóa đơn" extra={<Button type="primary">+ Tạo Hóa đơn</Button>}>
      <Table
        rowKey="key"
        columns={[
          { title: 'Số hóa đơn', dataIndex: 'code' },
          { title: 'Ngày lập', dataIndex: 'date' },
          { title: 'Tổng', dataIndex: 'amount', render: v => v.toLocaleString('vi-VN') + ' đ' },
          { title: 'Trạng thái', dataIndex: 'status', render: s => s==='paid'?<Tag color="green">Đã thanh toán</Tag>: s==='canceled'?<Tag color="red">Đã hủy</Tag>:<Tag color="gold">Chờ thanh toán</Tag> },
          { title: 'Thao tác', render: () => <Space><Button type="link">Xem</Button><Button type="link">In</Button><Button type="link" danger>Xóa</Button></Space> }
        ]}
        dataSource={rows}
      />
    </Card>
  );
}


