import { Button, Card, Col, Form, Input, Modal, Row, Select, message } from 'antd';
import { useEffect, useState } from 'react';
import { createRefraction, fetchPatients } from '../lib/api';

export function RefractionPage() {
  const [open, setOpen] = useState(false);
  return (
    <Card title="Khúc xạ">
      <Button type="primary" onClick={() => setOpen(true)}>+ Thêm khúc xạ</Button>
      <RefractionModal open={open} onClose={() => setOpen(false)} />
    </Card>
  );
}

function RefractionModal({ open, onClose }) {
  const [form] = Form.useForm();
  const [patients, setPatients] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => { if (open) { fetchPatients('').then(setPatients); } }, [open]);
  const onOk = async () => {
    const values = await form.validateFields();
    setSubmitting(true);
    try {
      await createRefraction({ patientId: values.patientId, od: values.od, os: values.os, notes: values.notes });
      message.success('Đã lưu đo khúc xạ');
      onClose();
      form.resetFields();
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <Modal title="Thêm Khúc xạ mới" open={open} onCancel={onClose} onOk={onOk} width={900} okText="Xác nhận" okButtonProps={{ loading: submitting }}>
      <Card size="small" title="Kết quả đo khúc xạ" style={{ marginBottom: 12 }}>
        <Form form={form} layout="vertical">
          <Form.Item label="Bệnh nhân" name="patientId" rules={[{ required: true, message: 'Chọn bệnh nhân' }]}>
            <Select showSearch placeholder="Chọn bệnh nhân" optionFilterProp="label" options={patients.map(p => ({ value: p.id, label: `${p.fullName} (${p.code})` }))} />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Row gutter={8}>
                <Col span={8}><Form.Item name={['od','sph']} label="Mắt phải SPH"><Input /></Form.Item></Col>
                <Col span={8}><Form.Item name={['od','cyl']} label="CYL"><Input /></Form.Item></Col>
                <Col span={8}><Form.Item name={['od','ax']} label="AX"><Input /></Form.Item></Col>
                <Col span={8}><Form.Item name={['od','add']} label="ADD"><Input /></Form.Item></Col>
                <Col span={16}><Form.Item name={['od','need']} label="Nhu cầu thị lực"><Select options={[{value:'near',label:'Gần'}, {value:'far',label:'Xa'}, {value:'bifocal',label:'2 tròng'}, {value:'progressive',label:'đa tròng'}]} /></Form.Item></Col>
              </Row>
            </Col>
            <Col span={12}>
              <Row gutter={8}>
                <Col span={8}><Form.Item name={['os','sph']} label="Mắt trái SPH"><Input /></Form.Item></Col>
                <Col span={8}><Form.Item name={['os','cyl']} label="CYL"><Input /></Form.Item></Col>
                <Col span={8}><Form.Item name={['os','ax']} label="AX"><Input /></Form.Item></Col>
                <Col span={8}><Form.Item name={['os','add']} label="ADD"><Input /></Form.Item></Col>
                <Col span={16}><Form.Item name={['os','need']} label="Nhu cầu thị lực"><Select options={[{value:'near',label:'Gần'}, {value:'far',label:'Xa'}, {value:'bifocal',label:'2 tròng'}, {value:'progressive',label:'đa tròng'}]} /></Form.Item></Col>
              </Row>
            </Col>
          </Row>
        </Form>
      </Card>
      <Card size="small" title="Chọn sản phẩm">
        <Row gutter={8}>
          <Col span={12}><Card hoverable>Tròng kính viễn thị</Card></Col>
          <Col span={12}><Card hoverable>Gọng kính kim loại bạc</Card></Col>
        </Row>
      </Card>
    </Modal>
  );
}


