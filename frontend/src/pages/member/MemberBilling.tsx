import { Card, Table, Typography, Space, Tag, Button, Row, Col, Alert, Divider, QRCode } from 'antd'
import { 
  CreditCardOutlined, CheckCircleOutlined, 
  BankOutlined, PaperClipOutlined, DownloadOutlined 
} from '@ant-design/icons'

const { Title, Text } = Typography

const MemberBilling = () => {
  const currentInvoice = {
    month: 'เมษายน 2026',
    items: [
      { key: '1', label: 'ค่าเช่าห้องพัก (Superior)', amount: 3500 },
      { key: '2', label: 'ค่าน้ำ (15 หน่วย x 10)', amount: 150 },
      { key: '3', label: 'ค่าไฟ (30 หน่วย x 7)', amount: 210 },
      { key: '4', label: 'ค่าบริการส่วนกลาง+ที่จอดรถ', amount: 90 }
    ],
    total: 3950,
    dueDate: '5 เม.ย. 2026'
  }

  const columns = [
    { title: 'รายการรายจ่าย', dataIndex: 'label', key: 'label' },
    { 
      title: 'จำนวนเงิน', 
      dataIndex: 'amount', 
      key: 'amount', 
      align: 'right' as const,
      render: (text: number) => <Text strong>฿{text.toLocaleString()}</Text> 
    },
  ]

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Alert
        message="โปรดชำระเงินตามกำหนด"
        description={`กรุณาชำระยอดค้างชำระภายในวันที่ ${currentInvoice.dueDate} เพื่อหลีกเลี่ยงค่าปรับและรักษาระบบพลังงานส่วนบุคคล`}
        type="warning"
        showIcon
        closable
        style={{ borderRadius: 16 }}
      />

      <Card 
        title={<Space orientation="horizontal"><CreditCardOutlined /> ใบสรุปค่าใช้จ่าย: {currentInvoice.month}</Space>} 
        extra={<Tag color="orange" variant="filled">Pending Payment</Tag>}
        variant="borderless"
        style={{ borderRadius: 20 }}
      >
        <Table 
            columns={columns} 
            dataSource={currentInvoice.items} 
            pagination={false} 
            size="middle"
            summary={() => (
                <Table.Summary fixed>
                  <Table.Summary.Row style={{ background: '#f8fafc' }}>
                    <Table.Summary.Cell index={0}><Text strong style={{ fontSize: 18 }}>รวมยอดชำระสุทธิ</Text></Table.Summary.Cell>
                    <Table.Summary.Cell index={1} align="right">
                      <Title level={3} style={{ margin: 0, color: '#2563eb' }}>฿{currentInvoice.total.toLocaleString()}</Title>
                    </Table.Summary.Cell>
                  </Table.Summary.Row>
                </Table.Summary>
            )}
        />

        <Divider style={{ margin: '32px 0' }} />

        <Row gutter={[48, 24]} align="middle">
          <Col xs={24} md={10} style={{ textAlign: 'center' }}>
             <Space orientation="vertical" align="center" style={{ width: '100%' }}>
                <Text strong>Scan PromptPay</Text>
                <div style={{ padding: 12, background: 'white', border: '1px solid #f1f5f9', borderRadius: 16, display: 'inline-block' }}>
                   <QRCode value={`https://promptpay.io/0812345678/${currentInvoice.total}`} size={160} bordered={false} color="#2563eb" />
                </div>
                <Text type="secondary" style={{ fontSize: 11 }}>รองรับทุกแอปธนาคารชั้นนำ</Text>
             </Space>
          </Col>
          <Col xs={24} md={14}>
             <Title level={5}><BankOutlined /> โอนผ่านบัญชีธนาคาร</Title>
             <Space orientation="vertical" style={{ width: '100%', marginBottom: 24 }}>
                <div style={{ background: '#f8fafc', padding: '12px 20px', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div>
                      <Text type="secondary" style={{ fontSize: 13 }}>ธนาคารกสิกรไทย (K-Bank)</Text>
                      <br /><Text strong style={{ fontSize: 16 }}>123-x-xxxx-4</Text>
                   </div>
                   <Button type="link" size="small">คัดลอก</Button>
                </div>
                <div style={{ background: '#f8fafc', padding: '12px 20px', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <div>
                      <Text type="secondary" style={{ fontSize: 13 }}>ธนาคารไทยพาณิชย์ (SCB)</Text>
                      <br /><Text strong style={{ fontSize: 16 }}>408-x-xxxx-9</Text>
                   </div>
                   <Button type="link" size="small">คัดลอก</Button>
                </div>
             </Space>

             <Space orientation="vertical" style={{ width: '100%', marginTop: 24 }}>
                <Button type="primary" size="large" block icon={<PaperClipOutlined />} style={{ height: 50, borderRadius: 12 }}>
                   ยืนยัน/แจ้งชำระเงิน (อัปโหลดสลิป)
                </Button>
                <Button block icon={<DownloadOutlined />} style={{ borderRadius: 12 }}>
                   ดาวน์โหลดใบแจ้งหนี้ (PDF)
                </Button>
             </Space>
          </Col>
        </Row>
      </Card>

      <Card variant="borderless" style={{ background: '#f0faff', borderRadius: 20 }}>
        <Space align="start" orientation="horizontal">
          <CheckCircleOutlined style={{ color: '#2563eb', fontSize: 20, marginTop: 4 }} />
          <div>
            <Text strong style={{ color: '#2563eb' }}>ระบบความปลอดภัยและประมวลผล</Text>
            <br />
            <Text type="secondary" style={{ fontSize: 13 }}>
                ระบบจะทำการตรวจสอบสลิปของท่านอัตโนมัติ และจะทำการอัปเดตสถานะ "ชำระแล้ว" ทันทีที่มีการตรวจสอบความถูกต้องเรียบร้อยภายใน 15-30 นาที
            </Text>
          </div>
        </Space>
      </Card>
    </div>
  )
}

export default MemberBilling
