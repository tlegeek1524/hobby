import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, Typography, Space, Progress, Table, Tag, Button, Skeleton, Badge, Drawer, Avatar, List, Grid } from 'antd'
import { 
  BarChart3, Users, CreditCard, Home, 
  TrendingUp, AlertCircle,
  PlusCircle, FileText, ChevronRight,
  Wrench, CalendarClock
} from 'lucide-react'
import { motion } from 'framer-motion'

const { Title, Text } = Typography
const { useBreakpoint } = Grid

const OwnerDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<{ title: string, count: string, color: string, type: string, icon: React.ReactNode, textColor: string } | null>(null)
  const screens = useBreakpoint()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const stats = [
    { title: 'ผู้เช่าปัจจุบัน', value: 84, suffix: 'คน', icon: <Users size={22} color="#1e40af" />, color: '#eff6ff', trend: '+4% จากดือนที่แล้ว' },
    { title: 'ห้องพักที่ว่าง', value: 12, suffix: 'ห้อง', icon: <Home size={22} color="#10b981" />, color: '#ecfdf5', trend: 'พร้อมเปิดให้เช่า' },
    { title: 'รายได้เดือนนี้', value: '242,500', suffix: '฿', icon: <CreditCard size={22} color="#7e22ce" />, color: '#f5f3ff', trend: 'ชำระแล้ว 78%' },
  ]

  // 📝 Urgent Tasks Data
  const urgentTasks = [
    { title: 'ผู้เช่ายังไม่ชำระค่าเช่า', count: '5 คน', color: '#fef2f2', textColor: '#ef4444', type: 'payment', icon: <CreditCard size={18} /> },
    { title: 'คำร้องซ่อมบำรุงใหม่', count: '2 รายการ', color: '#fffbeb', textColor: '#f59e0b', type: 'repair', icon: <Wrench size={18} /> },
    { title: 'ห้องพักที่สัญญาใกล้หมด', count: '3 ห้อง', color: '#eff6ff', textColor: '#3b82f6', type: 'contract', icon: <CalendarClock size={18} /> }
  ]

  // 📁 Detail Content for Drawer
  const getTaskDetails = (type: string) => {
    switch (type) {
        case 'payment':
            return [
                { room: '102', name: 'คุณมานะ', amount: '4,500฿', status: 'เกินกำหนด 2 วัน' },
                { room: '205', name: 'คุณจิตรา', amount: '5,500฿', status: 'เกินกำหนด 1 วัน' },
                { room: '401', name: 'คุณปกรณ์', amount: '3,800฿', status: 'รอการตรวจสอบสลิป' },
            ]
        case 'repair':
            return [
                { room: '304', name: 'ห้องน้ำรั่ว', amount: '-', status: 'เร่งด่วน' },
                { room: '101', name: 'แอร์ไม่เย็น', amount: '-', status: 'รอช่าง' },
            ]
        case 'contract':
            return [
                { room: '502', name: 'คุณวิมล', amount: 'สัญญาหมด: 15 เม.ย.', status: 'รอต่อสัญญา' },
                { room: '108', name: 'คุณสุชัย', amount: 'สัญญาหมด: 20 เม.ย.', status: 'แจ้งย้ายออก' },
            ]
        default: return []
    }
  }

  const handleTaskClick = (task: any) => {
    setSelectedTask(task)
    setDrawerOpen(true)
  }

  const columns = [
    { title: 'ห้อง', dataIndex: 'room', key: 'room', render: (t: string) => <Text strong>{t}</Text> },
    { title: 'ผู้เช่า', dataIndex: 'tenant', key: 'tenant' },
    { title: 'กิจกรรม', dataIndex: 'action', key: 'action' },
    { title: 'ยอดเงิน', dataIndex: 'amount', key: 'amount' },
    { 
      title: 'สถานะ', 
      dataIndex: 'status', 
      key: 'status',
      render: (s: string) => <Badge status={s === 'success' ? 'success' : (s === 'warning' ? 'warning' : 'processing')} text={s.toUpperCase()} />
    }
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 }}>
         <div>
            <Title level={2} style={{ margin: 0, fontWeight: 900 }}>สรุปภาพรวมวันนี้</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>ตรวจสอบสถานะการทำเงินและความเคลื่อนไหวล่าสุดของหอพักคุณ</Text>
         </div>
         <Space>
            <Button size="large" icon={<FileText size={18} />} style={{ borderRadius: 12, height: 48 }}>พิมพ์รายงาน</Button>
            <Button type="primary" size="large" icon={<PlusCircle size={18} />} style={{ borderRadius: 12, height: 48, background: '#1e40af' }}>เพิ่มรายการใหม่</Button>
         </Space>
      </div>

      <Row gutter={[24, 24]}>
         {stats.map((stat, i) => (
            <Col xs={24} md={8} key={i}>
               <Skeleton loading={loading} active avatar paragraph={{ rows: 1 }}>
                  <Card variant="borderless" style={{ background: stat.color, borderRadius: 24 }}>
                     <Space size={16} align="start">
                        <div style={{ background: '#ffffff', width: 52, height: 52, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                           {stat.icon}
                        </div>
                        <div>
                           <Text type="secondary" style={{ fontSize: 13, fontWeight: 600 }}>{stat.title}</Text>
                           <Row align="bottom" gutter={8}>
                              <Col><Title level={3} style={{ margin: 0, fontWeight: 900 }}>{stat.value}</Title></Col>
                              <Col><Text strong>{stat.suffix}</Text></Col>
                           </Row>
                           <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                              <TrendingUp size={14} color="#10b981" />
                              <Text style={{ fontSize: 11, color: '#64748b' }}>{stat.trend}</Text>
                           </div>
                        </div>
                     </Space>
                  </Card>
               </Skeleton>
            </Col>
         ))}
      </Row>

      <Row gutter={[24, 24]}>
         <Col xs={24} lg={16}>
            <Skeleton loading={loading} active paragraph={{ rows: 8 }}>
               <Card 
                  title={<Space><BarChart3 size={20} color="#1e40af" /> <Text strong>ประวัติการทำรายการล่าสุด</Text></Space>}
                  variant="borderless" 
                  style={{ borderRadius: 24, padding: 0, border: '1px solid #f1f5f9' }}
                  bodyStyle={{ padding: 0 }}
               >
                  <Table columns={columns} dataSource={[]} pagination={false} scroll={{ x: 600 }} />
               </Card>
            </Skeleton>
         </Col>
         <Col xs={24} lg={8}>
            <Skeleton loading={loading} active paragraph={{ rows: 6 }}>
               <Card 
                  title={<Space><AlertCircle size={20} color="#ef4444" /> <Text strong>สิ่งที่ต้องจัดการด่วน</Text></Space>}
                  variant="borderless" 
                  style={{ borderRadius: 24, border: '1px solid #f1f5f9' }}
               >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                     {urgentTasks.map((item, i) => (
                        <motion.div 
                            key={i} 
                            whileHover={{ scale: 1.02 }} 
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleTaskClick(item)}
                            style={{ 
                                background: item.color, padding: '16px 20px', borderRadius: 20, 
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                cursor: 'pointer', transition: 'all 0.2s'
                            }}
                        >
                           <Space size={12}>
                              <div style={{ color: item.textColor }}>{item.icon}</div>
                              <Text strong style={{ fontSize: 14 }}>{item.title}</Text>
                           </Space>
                           <Space>
                              <Text strong style={{ color: item.textColor }}>{item.count}</Text>
                              <ChevronRight size={16} color="#cbd5e1" />
                           </Space>
                        </motion.div>
                     ))}
                     <Progress percent={85} strokeColor="#1e40af" style={{ marginTop: 12 }} format={() => <Text style={{ fontSize: 12, fontWeight: 700 }}>ชำระแล้ว 85%</Text>} />
                  </div>
               </Card>
            </Skeleton>
         </Col>
      </Row>

      {/* 🚀 Detail Drawer - Full Responsive Fix */}
      <Drawer
        title={<Space><div style={{ background: selectedTask?.color, padding: 8, borderRadius: 10 }}>{selectedTask?.icon}</div> <Title level={4} style={{ margin: 0 }}>{selectedTask?.title}</Title></Space>}
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        width={screens && screens.md ? 450 : '100%'}
        headerStyle={{ borderBottom: '1px solid #f1f5f9', padding: '24px' }}
        bodyStyle={{ padding: '0px' }}
      >
        <List
            itemLayout="horizontal"
            dataSource={selectedTask ? getTaskDetails(selectedTask.type) : []}
            renderItem={(item) => (
              <div 
                style={{ 
                    padding: '24px', borderBottom: '1px solid #f8fafc',
                    transition: 'background 0.2s', cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Space size={16}>
                        <Avatar style={{ background: selectedTask?.color, color: selectedTask?.textColor, fontWeight: 800 }}>{item.room}</Avatar>
                        <div>
                            <Text strong style={{ fontSize: 16, display: 'block' }}>{item.name}</Text>
                            <Text type="secondary" style={{ fontSize: 13 }}>{item.amount}</Text>
                        </div>
                    </Space>
                    <Tag color={selectedTask?.textColor === '#ef4444' ? 'error' : 'processing'} style={{ borderRadius: 6 }}>
                        {item.status}
                    </Tag>
                </div>
              </div>
            )}
        />
        <div style={{ padding: 24 }}>
           <Button type="primary" block size="large" style={{ borderRadius: 14, height: 50, background: selectedTask?.textColor }}>ส่งแจ้งเตือนทั้งหมด</Button>
        </div>
      </Drawer>
    </div>
  )
}

export default OwnerDashboard
