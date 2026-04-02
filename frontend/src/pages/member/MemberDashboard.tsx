import React from 'react'
import { Card, Col, Row, Statistic, Progress, Timeline, Space, Tag, Typography, Table, Button, Grid, Badge } from 'antd'
import { 
  CalendarOutlined, PhoneOutlined, ArrowUpOutlined, ArrowDownOutlined,
  DashboardOutlined, NotificationOutlined
} from '@ant-design/icons'
import { ShieldCheck } from 'lucide-react'

const { Title, Text, Paragraph } = Typography
const { useBreakpoint } = Grid

const MemberDashboard: React.FC = () => {
  const screens = useBreakpoint()
  const paddingSize = screens.md ? 32 : 16

  const residentInfo = {
    name: 'กิตติพงษ์ ทองคำ',
    room: '305',
    unitType: 'ห้องปรับอากาศพรีเมียม (เตียงคู่)',
    contractStart: '01 ม.ค. 2026',
    contractEnd: '31 ธ.ค. 2026',
    deposit: 7000.00,
    balance: 3950.00,
  }

  const bills = {
    electricity: { value: 30, percent: 65, total: 210 },
    water: { value: 15, percent: 40, total: 150 }
  }

  const meterColumns = [
    { title: 'รายการรายชื่อ', dataIndex: 'type', key: 'type', render: (text: string) => <Text strong style={{ fontSize: screens.md ? 16 : 14 }}>{text}</Text> },
    { title: 'หน่วย', dataIndex: 'diff', key: 'diff', render: (text: number) => <Text style={{ fontSize: screens.md ? 16 : 14 }}>{text} หน่วย</Text> },
    { title: 'รวม(บาท)', dataIndex: 'total', key: 'total', align: 'right' as const, render: (text: number) => <Text strong type="danger" style={{ fontSize: screens.md ? 18 : 16 }}>฿{text.toLocaleString()}</Text> },
  ]

  const meterData = [
    { key: '1', type: 'ค่าไฟฟ้าประจำรอบ', diff: bills.electricity.value, total: bills.electricity.total },
    { key: '2', type: 'ค่าน้ำประปาประจำรอบ', diff: bills.water.value, total: bills.water.total },
  ]

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: paddingSize }}>
      {/* 📊 ส่วนสรุปยอดเงิน */}
      <Row gutter={[paddingSize, paddingSize]} align="stretch">
        <Col xs={24} lg={10}>
          <Card 
            variant="borderless" 
            style={{ 
              background: '#f8fafc', 
              borderRadius: 24,
              border: '1px solid #e2e8f0',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center'
            }}
          >
            <Statistic 
              title={<Text strong style={{ color: '#64748b', fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.5px' }}>ยอดเงินค้างชำระทั้งหมด</Text>}
              value={residentInfo.balance}
              precision={2}
              prefix="฿"
              styles={{ content: { fontSize: screens.md ? 42 : 32, fontWeight: 900, color: '#0f172a', letterSpacing: '-1px' } }}
            />
            <div style={{ marginTop: 20 }}>
                <Tag color="processing" style={{ borderRadius: 6, fontWeight: 700, padding: '4px 12px', border: 'none' }}>
                   <CalendarOutlined style={{ marginRight: 8 }} /> กำหนดชำระ: 05 เม.ย. นี้
                </Tag>
            </div>
          </Card>
        </Col>
        
        <Col xs={24} lg={14}>
           <Row gutter={[16, 16]}>
              <Col xs={24} sm={12}>
                <Card variant="borderless" style={{ borderRadius: 24, border: '1px solid #f1f5f9', background: '#ffffff' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                      <Text strong style={{ color: '#64748b' }}>การใช้ไฟฟ้า (Units)</Text>
                      <ArrowUpOutlined style={{ color: '#ef4444' }} />
                   </div>
                   <Title level={2} style={{ margin: '0 0 12px 0', fontWeight: 900 }}>{bills.electricity.value}</Title>
                   <Progress percent={bills.electricity.percent} strokeColor="#2563eb" showInfo={false} strokeWidth={8} />
                   <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 12 }}>+12% จากเดือนที่ผ่านมา</Text>
                </Card>
              </Col>
              <Col xs={24} sm={12}>
                <Card variant="borderless" style={{ borderRadius: 24, border: '1px solid #f1f5f9', background: '#ffffff' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                      <Text strong style={{ color: '#64748b' }}>การใช้น้ำ (Units)</Text>
                      <ArrowDownOutlined style={{ color: '#10b981' }} />
                   </div>
                   <Title level={2} style={{ margin: '0 0 12px 0', fontWeight: 900 }}>{bills.water.value}</Title>
                   <Progress percent={bills.water.percent} strokeColor="#06b6d4" showInfo={false} strokeWidth={8} />
                   <Text type="secondary" style={{ fontSize: 12, display: 'block', marginTop: 12 }}>-5% จากเดือนที่ผ่านมา</Text>
                </Card>
              </Col>
           </Row>
        </Col>
      </Row>

      {/* 📄 ข้อมูลห้องพักและรายละเอียดบิล */}
      <Row gutter={[paddingSize, paddingSize]}>
        <Col xs={24} xl={16}>
          <Space direction="vertical" size={paddingSize} style={{ width: '100%' }}>
            <Card title={<Space><ShieldCheck size={20} color="#2563eb" /> ข้อมูลห้องพัก {residentInfo.room}</Space>} variant="borderless" style={{ borderRadius: 24, border: '1px solid #f1f5f9' }}>
               <Row gutter={[24, 24]}>
                  <Col xs={12} sm={8}>
                     <Paragraph type="secondary" style={{ marginBottom: 4 }}>รูปแบบห้องพัก</Paragraph>
                     <Text strong style={{ fontSize: 16 }}>{residentInfo.unitType}</Text>
                  </Col>
                  <Col xs={12} sm={8}>
                     <Paragraph type="secondary" style={{ marginBottom: 4 }}>เงินประกันหอพัก</Paragraph>
                     <Text strong style={{ fontSize: 16, color: '#10b981' }}>฿{residentInfo.deposit.toLocaleString()}</Text>
                  </Col>
                  <Col xs={24} sm={8}>
                     <Paragraph type="secondary" style={{ marginBottom: 4 }}>สถานะสัญญาเช่า</Paragraph>
                     <Badge status="processing" text={<Text strong style={{ fontSize: 15 }}>เหลืออีก 272 วัน</Text>} />
                  </Col>
               </Row>
            </Card>

            <Card title={<Space><DashboardOutlined style={{ color: '#2563eb' }} /> รายละเอียดการจดมิเตอร์</Space>} variant="borderless" style={{ borderRadius: 24, border: '1px solid #f1f5f9' }}>
               <Table 
                columns={meterColumns} 
                dataSource={meterData} 
                pagination={false} 
                size={screens.md ? "large" : "middle"}
                style={{ background: 'transparent' }}
               />
            </Card>
          </Space>
        </Col>

        {/* 📢 ข่าวประกาศและช่องทางติดต่อ */}
        <Col xs={24} xl={8}>
          <Space direction="vertical" size={paddingSize} style={{ width: '100%' }}>
            <Card title={<Space><NotificationOutlined style={{ color: '#2563eb' }} /> ข่าวสารวันนี้</Space>} variant="borderless" style={{ borderRadius: 24, background: '#f8fafc', border: '1px solid #f1f5f9' }}>
               <Timeline
                  items={[
                    { color: '#2563eb', children: <Text strong>อัปเกรดความแรงเน็ต 1Gbps ทุกวัย</Text> },
                    { color: '#10b981', children: <Text strong>บริการล้างแอร์ฟรี 12 เม.ย. นี้</Text> },
                    { children: <Text style={{ color: '#64748b' }}>ชําระค่าห้องผ่านแอปได้แล้ววันนี้</Text> },
                  ]}
               />
            </Card>

            <Card title={<Space><PhoneOutlined style={{ color: '#2563eb' }} /> ติดต่อสอบถาม</Space>} variant="borderless" style={{ borderRadius: 24, border: '1px solid #f1f5f9' }}>
               <Space direction="vertical" style={{ width: '100%' }} size="middle">
                  <Button block style={{ height: 48, borderRadius: 12, fontSize: 15, textAlign: 'left', fontWeight: 600 }}>081-xxx-xxxx (ฝ่ายสำนักงาน)</Button>
                  <Button block style={{ height: 48, borderRadius: 12, fontSize: 15, textAlign: 'left', fontWeight: 600 }}>พิกัดสำนักงาน ชั้น 1</Button>
                  <div style={{ textAlign: 'center', padding: '16px', borderRadius: 16, background: '#f1f5f9' }}>
                     <Text type="secondary" style={{ fontSize: 11, fontWeight: 800 }}>เวลาทำการ: 09:00 - 18:00 น. (ทุกวัน)</Text>
                  </div>
               </Space>
            </Card>
          </Space>
        </Col>
      </Row>
    </div>
  )
}

export default MemberDashboard
