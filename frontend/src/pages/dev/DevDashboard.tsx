import React from 'react'
import { Card, Row, Col, Statistic, Table, Tag, Typography, Progress, Space } from 'antd'
import { 
  Building2, Users, CreditCard, TrendingUp, 
  Activity, ShieldCheck, Globe
} from 'lucide-react'
import { motion } from 'framer-motion'

const { Title, Text, Paragraph } = Typography

const DevDashboard: React.FC = () => {
  // Mock Dormitories Data
  const dormData = [
    { key: '1', name: 'รัชดา คอนโดเนียม', owner: 'คุณรวินท์ภัทร', rooms: 120, joined: '2026-01-15', status: 'active', revenue: '85,000' },
    { key: '2', name: 'หอพักสไตล์โมเดิร์น (BTS เอกมัย)', owner: 'คุณจิรวุฒิ', rooms: 45, joined: '2026-02-28', status: 'active', revenue: '32,500' },
    { key: '3', name: 'สกายวิว แมนชั่น', owner: 'คุณนพดล', rooms: 210, joined: '2026-03-05', status: 'maintenance', revenue: '145,000' },
    { key: '4', name: 'กรีนฮิลล์ เรสซิเดนซ์', owner: 'คุณพัชรี', rooms: 85, joined: '2026-03-12', status: 'active', revenue: '59,200' },
    { key: '5', name: 'พรีเมี่ยม ดอร์ม บางซื่อ', owner: 'คุณอนันต์', rooms: 150, joined: '2026-03-25', status: 'pending', revenue: '0' },
  ]

  const columns = [
    {
      title: 'ชื่อหอพัก / โครงการ',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <Text strong style={{ fontSize: 15 }}>{text}</Text>
    },
    {
      title: 'เจ้าของ',
      dataIndex: 'owner',
      key: 'owner',
    },
    {
      title: 'จำนวนยูนิต',
      dataIndex: 'rooms',
      key: 'rooms',
      render: (rooms: number) => <Tag color="blue" bordered={false}>{rooms} ยูนิต</Tag>
    },
    {
      title: 'รายได้ (เดือนนี้)',
      dataIndex: 'revenue',
      key: 'revenue',
      render: (val: string) => <Text strong style={{ color: '#059669' }}>฿{val}</Text>
    },
    {
      title: 'สถานะระบบ',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const colors: any = { active: 'success', pending: 'warning', maintenance: 'error' }
        return <Tag color={colors[status]} style={{ textTransform: 'uppercase', fontWeight: 700, borderRadius: 6 }}>{status}</Tag>
      }
    }
  ]

  return (
    <div style={{ maxWidth: 1400, margin: '0 auto' }}>
      <header style={{ marginBottom: 40 }}>
         <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            <Title level={2} style={{ margin: 0, fontWeight: 900, fontSize: '2.5rem', letterSpacing: '-1.5px' }}>HorPay Developer Console</Title>
            <Paragraph type="secondary" style={{ fontSize: 16 }}>ภาพรวมเครือข่ายหอพักและการทำงานของระบบ API ทั้งหมด</Paragraph>
         </motion.div>
      </header>

      {/* Stats Cards */}
      <Row gutter={[24, 24]} style={{ marginBottom: 40 }}>
        {[
          { title: 'Total Dormitories', value: 1248, desc: '+12% from last month', icon: <Building2 />, color: '#6366f1' },
          { title: 'Active Tenants', value: 18452, desc: '89.4% Occupancy rate', icon: <Users />, color: '#2563eb' },
          { title: 'Platform Volume', value: '4.8M', prefix: '฿', desc: 'Total transaction value', icon: <CreditCard />, color: '#059669' },
          { title: 'System Health', value: '99.9%', desc: 'Uptime (Last 30 days)', icon: <ShieldCheck />, color: '#f59e0b' }
        ].map((stat, i) => (
          <Col xs={24} sm={12} lg={6} key={i}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: i * 0.1 }}>
              <Card bordered={false} style={{ borderRadius: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                   <div style={{ padding: 12, borderRadius: 16, background: `${stat.color}15`, color: stat.color }}>{React.cloneElement(stat.icon as any, { size: 24 })}</div>
                   <Tag color="cyan" bordered={false}>{stat.desc}</Tag>
                </div>
                <Statistic title={<span style={{ fontWeight: 600 }}>{stat.title}</span>} value={stat.value} prefix={stat.prefix} valueStyle={{ fontWeight: 900, fontSize: '2rem' }} />
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]}>
        {/* Mock Chart Section */}
        <Col lg={16}>
          <Card 
            title={<Title level={4} style={{ margin: 0 }}>Growth Statistics</Title>} 
            extra={<Tag color="blue" icon={<TrendingUp size={14} />}>Realtime</Tag>} 
            bordered={false} 
            style={{ borderRadius: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.03)', height: '100%' }}
          >
            <div style={{ padding: '24px 0' }}>
               <Row gutter={[16, 16]}>
                  <Col span={12}>
                     <Space direction="vertical" size="large" style={{ width: '100%' }}>
                        <div>
                           <Text type="secondary">API Usage Load</Text>
                           <Progress percent={78} strokeColor="#6366f1" strokeWidth={12} status="active" />
                        </div>
                        <div>
                           <Text type="secondary">Database Capacity</Text>
                           <Progress percent={42} strokeColor="#059669" strokeWidth={12} />
                        </div>
                        <div>
                           <Text type="secondary">New Signup Requests (High Volume)</Text>
                           <Progress percent={91} strokeColor="#f59e0b" strokeWidth={12} />
                        </div>
                     </Space>
                  </Col>
                  <Col span={12} style={{ textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <div style={{ padding: 32, background: '#f8fafc', borderRadius: 40, border: '2px dashed #e2e8f0' }}>
                        <Activity size={80} style={{ color: '#cbd5e1', marginBottom: 16 }} />
                        <Paragraph type="secondary">Interactive Chart Library Placeholder<br/>(Integrating Recharts...)</Paragraph>
                        <Tag color="blue">DATA FEDERATION ACTIVE</Tag>
                     </div>
                  </Col>
               </Row>
            </div>
          </Card>
        </Col>

        {/* Global Access Map Side Card */}
        <Col lg={8}>
          <Card bordered={false} style={{ borderRadius: 24, background: 'linear-gradient(135deg, #1e293b, #0f172a)', color: 'white', overflow: 'hidden', height: '100%', position: 'relative' }}>
             <Globe size={180} style={{ position: 'absolute', right: -40, bottom: -40, opacity: 0.1, color: 'white' }} />
             <Space direction="vertical" size="middle">
                <div style={{ padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.1)', display: 'inline-flex' }}><TrendingUp size={24} /></div>
                <Title level={3} style={{ color: 'white', margin: 0, fontWeight: 900 }}>Geo-Distribution</Title>
                <Paragraph style={{ color: 'rgba(255,255,255,0.6)' }}>Bangkok Metropolitan accounts for 68% of the platform activity this year.</Paragraph>
                <div style={{ marginTop: 20 }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><Text style={{ color: 'white' }}>Bangkok</Text><Text style={{ color: 'rgba(255,255,255,0.6)' }}>68%</Text></div>
                   <Progress percent={68} strokeColor="#6366f1" showInfo={false} />
                </div>
                <div style={{ marginTop: 12 }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}><Text style={{ color: 'white' }}>Chiang Mai</Text><Text style={{ color: 'rgba(255,255,255,0.6)' }}>14%</Text></div>
                   <Progress percent={14} strokeColor="#ec4899" showInfo={false} />
                </div>
             </Space>
          </Card>
        </Col>

        {/* Dormitory Table */}
        <Col span={24}>
          <Card 
            bordered={false} 
            title={<Title level={4} style={{ margin: 0 }}>Registered Dormitories Registry</Title>} 
            style={{ borderRadius: 24, boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}
          >
            <Table 
               columns={columns} 
               dataSource={dormData} 
               pagination={false} 
               rowKey="key"
               style={{ cursor: 'pointer' }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default DevDashboard
