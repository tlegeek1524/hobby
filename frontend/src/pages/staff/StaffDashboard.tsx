import { Card, Row, Col, Statistic, List, Avatar, Typography, Tag, Button, Space } from 'antd'
import { 
  HistoryOutlined, CheckCircleOutlined, ThunderboltOutlined, 
  ToolOutlined, PlayCircleOutlined 
} from '@ant-design/icons'

const { Title, Text } = Typography

const StaffDashboard: React.FC = () => {
  const stats = [
    { title: 'งานคงค้าง', value: 25, color: '#0891b2', icon: <HistoryOutlined /> },
    { title: 'เสร็จสิ้นวันนี้', value: 12, color: '#16a34a', icon: <CheckCircleOutlined /> },
    { title: 'แจ้งใหม่ (New)', value: 3, color: '#f59e0b', icon: <ThunderboltOutlined /> },
  ]

  const liveTasks = [
    { key: '1', task: 'แจ้งซ่อมแอร์ห้อง 201', time: '10:30', priority: 'High', user: 'คุณวิไลลักษณ์' },
    { key: '2', task: 'น้ำรั่วซึมห้อง 105 (ห้องน้ำ)', time: '11:15', priority: 'Normal', user: 'คุณสมชาย' },
    { key: '3', task: 'กุญแจห้อง 402 ชำรุด', time: '12:00', priority: 'Low', user: 'คุณกิตติพงษ์' },
  ]

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
         <Title level={2} style={{ margin: 0 }}>ศูนย์ฝ่ายปฏิบัติการ (Operations Hub)</Title>
         <Text type="secondary">จัดการงานแจ้งซ่อม บันทึกมิเตอร์ และการดูแลความเรียบร้อยของอาคาร</Text>
      </div>

      {/* STATS */}
      <Row gutter={[24, 24]}>
        {stats.map((s, idx) => (
           <Col xs={24} md={8} key={idx}>
              <Card bordered={false} style={{ borderRadius: 12 }}>
                 <Statistic 
                    title={s.title} 
                    value={s.value} 
                    prefix={s.icon} 
                    valueStyle={{ fontWeight: 800, color: s.color }} 
                 />
              </Card>
           </Col>
        ))}
      </Row>

      {/* LIVE TASKS */}
      <Card 
        title={<Space><ToolOutlined /> รายการงานรอการดำเนินการ (Live Jobs)</Space>}
        bordered={false}
        style={{ borderRadius: 12 }}
      >
        <List
            itemLayout="horizontal"
            dataSource={liveTasks}
            renderItem={(item) => (
              <List.Item
                actions={[
                    <Button key="accept" type="primary" size="small" icon={<PlayCircleOutlined />}>รับงาน</Button>, 
                    <Button key="view" size="small">ดูรูปหน้างาน</Button>
                ]}
                style={{ background: '#f8fafc', padding: '16px 20px', borderRadius: 16, marginBottom: 12, border: 'none' }}
              >
                <List.Item.Meta
                  avatar={<Avatar icon={<ToolOutlined />} style={{ background: '#2563eb' }} />}
                  title={<Space><Text strong>{item.task}</Text><Tag color={item.priority === 'High' ? 'red' : 'blue'}>{item.priority}</Tag></Space>}
                  description={<Text type="secondary">ผู้แจ้ง: {item.user} • เวลาที่แจ้ง: {item.time} น.</Text>}
                />
              </List.Item>
            )}
        />
      </Card>
    </div>
  )
}

export default StaffDashboard
