import { Badge, Button, Card, Form, Input, Modal, Space, Table, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { createPatient, fetchPatients } from '../lib/api';

function mapPatientsToRows(pats) {
  return pats.map(p => ({
    key: p.id,
    name: p.fullName,
    contact: p.phone ?? '',
    reason: 'Khám mắt',
    vision: '',
    status: 'waiting'
  }));
}

const columns = [
  { title: 'Liên hệ', dataIndex: 'contact' },
  { title: 'Họ tên', dataIndex: 'name' },
  { title: 'Lý do khám', dataIndex: 'reason' },
  { title: 'Thị lực', dataIndex: 'vision' },
  {
    title: 'Trạng thái',
    dataIndex: 'status',
    render: (s) => s === 'done' ? <Tag color="green">Hoàn thành</Tag> : <Tag color="gold">Chờ khám</Tag>
  },
  {
    title: 'Thao tác',
    render: () => <Space><Button type="link">Khúc xạ</Button><Button type="link">Sửa</Button><Button type="link" danger>Xóa</Button></Space>
  }
];

export function ReceptionPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await fetchPatients(q);
      setRows(mapPatientsToRows(data));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Space>
        <Badge count={rows.length} showZero> <Card size="small" title="Tổng bệnh nhân" /> </Badge>
      </Space>
      <Space style={{ width: '100%', justifyContent: 'space-between' }}>
        <Input.Search value={q} onChange={e=>setQ(e.target.value)} onSearch={load} placeholder="Tìm kiếm theo tên, số điện thoại hoặc mã BN..." style={{ maxWidth: 420 }} />
        <Space>
          <Button onClick={load}>Làm mới</Button>
          <Button type="primary" onClick={()=>setModalOpen(true)}>+ Thêm bệnh nhân</Button>
        </Space>
      </Space>
      <Table rowKey="key" columns={columns} dataSource={rows} loading={loading} pagination={{ pageSize: 10 }} />
      <NewPatientModal open={modalOpen} onClose={()=>setModalOpen(false)} onCreated={load} />
    </Space>
  );
}

function NewPatientModal({ open, onClose, onCreated }) {
  const [form] = Form.useForm();
  const [submitting, setSubmitting] = useState(false);
  const onOk = async () => {
    try {
      const values = await form.validateFields();
      setSubmitting(true);
      await createPatient(values);
      onClose();
      onCreated();
      form.resetFields();
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <Modal title="Thêm bệnh nhân" open={open} onCancel={onClose} onOk={onOk} okButtonProps={{ loading: submitting }}>
      <Form form={form} layout="vertical">
        <Form.Item label="Họ tên" name="fullName" rules={[{ required: true, message: 'Nhập họ tên' }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Số điện thoại" name="phone">
          <Input />
        </Form.Item>
        <Form.Item label="Giới tính" name="gender">
          <Input />
        </Form.Item>
        <Form.Item label="Địa chỉ" name="address">
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
}


