import React from 'react'
import { Card, Col, Row, Statistic, Progress, Timeline, Space, Tag, Typography, Table, Divider, Button } from 'antd'
import { 
  InfoCircleOutlined, 
  NotificationOutlined, CalendarOutlined, 
  ArrowUpOutlined, ArrowDownOutlined, PhoneOutlined, EnvironmentOutlined,
  DashboardOutlined
} from '@ant-design/icons'

const { Title, Text, Paragraph } = Typography

const MemberDashboard: React.FC = () => {
  const residentInfo = {
    name: 'กิตติพงษ์ ทองคำ',
    room: '305',
    unitType: 'Superior Air (Double Bed)',
    contractStart: '01 ม.ค. 2026',
    contractEnd: '31 ธ.ค. 2026',
    deposit: 7000.00,
    balance: 3950.00,
    electricityRate: 7.0,
    waterRate: 18.0
  }

  const bills = {
    electricity: { prev: 1250, current: 1280, diff: 30, total: 210 },
    water: { prev: 420, current: 435, diff: 15, total: 150 }
  }

  const meterColumns = [
    { title: 'รายการ', dataIndex: 'type', key: 'type' },
    { title: 'ครั้งก่อน', dataIndex: 'prev', key: 'prev' },
    { title: 'ครั้งนี้', dataIndex: 'curr', key: 'curr' },
    { title: 'หน่วย', dataIndex: 'diff', key: 'diff', render: (text: number) => <Text strong>{text}</Text> },
    { title: 'รวม(บาท)', dataIndex: 'total', key: 'total', render: (text: number) => <Text strong type="danger">฿{text.toLocaleString()}</Text> },
  ]

  const meterData = [
    { key: '1', type: 'ไฟฟ้า (Electricity)', prev: bills.electricity.prev, curr: bills.electricity.current, diff: bills.electricity.diff, total: bills.electricity.total },
    { key: '2', type: 'ประปา (Water)', prev: bills.water.prev, curr: bills.water.current, diff: bills.water.diff, total: bills.water.total },
  ]

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* SECTION 1: TOP STATS */}
      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card 
            bordered={false} 
            style={{ 
              background: 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)', 
              color: 'white',
              borderRadius: 12,
              boxShadow: '0 4px 12px rgba(37,99,235,0.1)'
            }}
          >
            <Statistic 
              title={<Text style={{ color: 'rgba(255,255,255,0.7)', fontWeight: '600' }}>ยอดค้างชำระปัจจุบัน</Text>}
              value={residentInfo.balance}
              precision={2}
              prefix="฿"
              valueStyle={{ color: 'white', fontSize: 32, fontWeight: 800 }}
            />
            <Space style={{ marginTop: 12 }}>
                <Tag color="rgba(255,255,255,0.2)" bordered={false} style={{ color: 'white' }}>
                   <CalendarOutlined /> Due: 05 Apr
                </Tag>
            </Space>
          </Card>
        </Col>
        
        <Col xs={24} md={8}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic 
              title="การใช้ไฟฟ้า (Electricity)"
              value={bills.electricity.diff}
              suffix={<ArrowUpOutlined style={{ color: '#ff4d4f', fontSize: 14 }} />}
              valueStyle={{ fontWeight: 800 }}
            />
            <Progress 
                percent={65} 
                strokeColor="#2563eb"
                showInfo={false} 
                style={{ marginTop: 12 }} 
                status="active"
            />
            <Text type="secondary" style={{ fontSize: 11 }}>+12% ↗ จากเดือนที่แล้ว</Text>
          </Card>
        </Col>

        <Col xs={24} md={8}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
            <Statistic 
              title="การใช้ประปา (Water)"
              value={bills.water.diff}
              suffix={<ArrowDownOutlined style={{ color: '#52c41a', fontSize: 14 }} />}
              valueStyle={{ fontWeight: 800 }}
            />
            <Progress 
                percent={40} 
                strokeColor="#0891b2"
                showInfo={false} 
                style={{ marginTop: 12 }} 
                status="normal"
            />
            <Text type="secondary" style={{ fontSize: 11 }}>-5% ↘ จากเดือนที่แล้ว</Text>
          </Card>
        </Col>
      </Row>

      {/* SECTION 2: GRID FOR DETAILED INFO */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <Card title={<Space><InfoCircleOutlined style={{ color: '#2563eb' }} /> ข้อมูลสัญญาเช่าและห้องพัก</Space>} bordered={false} style={{ borderRadius: 12 }}>
               <Row gutter={[24, 24]}>
                  <Col span={12}>
                     <Paragraph style={{ marginBottom: 0 }} type="secondary">Resident Unit</Paragraph>
                     <Title level={4} style={{ marginTop: 0 }}>Room {residentInfo.room}</Title>
                     <Tag color="blue">{residentInfo.unitType}</Tag>
                  </Col>
                  <Col span={12}>
                     <Paragraph style={{ marginBottom: 0 }} type="secondary">Contract Period</Paragraph>
                     <Title level={5} style={{ marginTop: 0 }}>{residentInfo.contractStart} - {residentInfo.contractEnd}</Title>
                     <Text type="warning" strong>เหลืออายุโฉนดอีก 272 วัน</Text>
                  </Col>
                  <Col span={12}>
                     <Paragraph style={{ marginBottom: 0 }} type="secondary">Deposit (เงินประกัน)</Paragraph>
                     <Title level={4} style={{ marginTop: 0 }}>฿{residentInfo.deposit.toLocaleString()}</Title>
                  </Col>
               </Row>
            </Card>

            <Card title={<Space><DashboardOutlined /> รายละเอียดมิเตอร์รายหน่วย</Space>} bordered={false} style={{ borderRadius: 12 }}>
               <Table 
                columns={meterColumns} 
                dataSource={meterData} 
                pagination={false} 
                size="middle"
               />
            </Card>
          </Space>
        </Col>

        <Col xs={24} lg={8}>
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <Card title={<Space><NotificationOutlined /> ข่าวสารและประกาศ</Space>} bordered={false} style={{ borderRadius: 12, background: '#f5faff' }}>
               <Timeline
                  items={[
                    {
                      color: 'green',
                      children: (
                        <div>
                           <Text strong>อัปเกรด Wi-Fi 6 สำเร็จ</Text>
                           <br />
                           <Text type="secondary" style={{ fontSize: 12 }}>ความเร็วสูงสุด 1Gbps ทุกห้อง</Text>
                        </div>
                      ),
                    },
                    {
                      color: 'blue',
                      children: (
                        <div>
                           <Text strong>ประกาศ: ล้างแอร์ประจำปี</Text>
                           <br />
                           <Text type="secondary" style={{ fontSize: 12 }}>เข้าดำเนินการ 12 เม.ย. นี้</Text>
                        </div>
                      ),
                    },
                    {
                      children: 'ประชุมลูกบ้านต้นปี 2026',
                    },
                  ]}
               />
            </Card>

            <Card title={<Space><PhoneOutlined /> ช่องทางการติดต่อ</Space>} bordered={false} style={{ borderRadius: 12 }}>
               <Space direction="vertical" style={{ width: '100%' }} size="middle">
                  <Button block icon={<PhoneOutlined />} style={{ textAlign: 'left', borderRadius: 8 }}>081-xxx-xxxx (Official)</Button>
                  <Button block icon={<EnvironmentOutlined />} style={{ textAlign: 'left', borderRadius: 8 }}>ติดต่อเคาน์เตอร์ชั้น 1</Button>
                  <Divider style={{ margin: '8px 0' }} />
                  <div style={{ textAlign: 'center', background: '#f8fafc', padding: '12px', borderRadius: 8 }}>
                     <Text type="secondary" style={{ fontSize: 12 }}>Office Hours: 09:00 - 18:00</Text>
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
