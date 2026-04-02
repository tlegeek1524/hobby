import { Card, Row, Col, Statistic, List, Avatar, Typography, Tag, Button, Space } from 'antd'
import { 
  HistoryOutlined, CheckCircleOutlined, ThunderboltOutlined, 
  ToolOutlined, PlayCircleOutlined 
} from '@ant-design/icons'

const { Title, Text } = Typography

const StaffDashboard: React.FC = () => {
  const stats = [
    { title: 'งานค้าง', value: 25, color: '#0891b2', icon: <HistoryOutlined /> },
    { title: 'เสร็จแล้ว', value: 12, color: '#10b981', icon: <CheckCircleOutlined /> },
    { title: 'เพิ่งแจ้ง', value: 3, color: '#f59e0b', icon: <ThunderboltOutlined /> },
  ]

  const liveTasks = [
    { key: '1', task: 'แอร์ไม่เย็นห้อง 201', time: '10:30', priority: 'เร่งด่วน', user: 'คุณวิไลลักษณ์' },
    { key: '2', task: 'น้ำซึมห้องน้ำ 105', time: '11:15', priority: 'ปกติ', user: 'คุณสมชาย' },
    { key: '3', task: 'กุญแจ 402 ติดขัด', time: '12:00', priority: 'ปกติ', user: 'คุณกิตติพงษ์' },
  ]

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div>
         <Title level={2} style={{ margin: 0, fontWeight: 800 }}>รายการงานวันนี้</Title>
         <Text type="secondary" style={{ fontSize: 16 }}>ตรวจสอบงานซ่อมและสถานะหอพักล่าสุด</Text>
      </div>

      {/* สรุปงาน (กล่องใหญ่ อ่านง่าย) */}
      <Row gutter={[24, 24]}>
        {stats.map((s, idx) => (
           <Col xs={24} md={8} key={idx}>
              <Card variant="borderless" style={{ borderRadius: 24, border: '1px solid #f1f5f9' }}>
                 <Statistic 
                    title={<Text strong style={{ fontSize: 16, color: '#64748b' }}>{s.title}</Text>} 
                    value={s.value} 
                    prefix={s.icon} 
                    styles={{ content: { fontWeight: 900, color: s.color, fontSize: 36 } }} 
                 />
              </Card>
           </Col>
        ))}
      </Row>

      {/* งานที่ต้องทำ (รายการสะอาดตา) */}
      <Card 
        title={<Title level={4} style={{ margin: 0 }}>งานแจ้งซ่อมรอการดำเนินการ</Title>}
        variant="borderless"
        style={{ borderRadius: 24, border: '1px solid #f1f5f9' }}
      >
        <List
            itemLayout="horizontal"
            dataSource={liveTasks}
            renderItem={(item) => (
              <List.Item
                actions={[
                    <Button key="accept" type="primary" size="large" icon={<PlayCircleOutlined />} style={{ borderRadius: 12, height: 48, fontWeight: 700 }}>กดรับงานนี้</Button>, 
                    <Button key="view" size="large" style={{ borderRadius: 12, height: 48 }}>ดูรายละเอียด</Button>
                ]}
                style={{ 
                  background: '#f8fafc', 
                  padding: '24px', 
                  borderRadius: 20, 
                  marginBottom: 16, 
                  border: '1px solid #f1f5f9',
                }}
              >
                <List.Item.Meta
                  avatar={<Avatar icon={<ToolOutlined />} style={{ background: '#1e40af', width: 50, height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }} />}
                  title={
                    <Space style={{ marginBottom: 4 }}>
                       <Text strong style={{ fontSize: 18, color: '#1e293b' }}>{item.task}</Text>
                       <Tag color={item.priority === 'เร่งด่วน' ? 'error' : 'blue'} variant="filled" style={{ borderRadius: 8, padding: '2px 10px' }}>{item.priority}</Tag>
                    </Space>
                  }
                  description={<Text type="secondary" style={{ fontSize: 15 }}>ผู้แจ้ง: {item.user} • แจ้งเมื่อ: {item.time} น.</Text>}
                />
              </List.Item>
            )}
        />
      </Card>
    </div>
  )
}

export default StaffDashboard
