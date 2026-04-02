import React, { useState } from 'react'
import { Table, Tag, Card, Row, Col, Typography, Input, Button, Space, message, Badge } from 'antd'
import { 
  Building2, Search, PlusCircle, 
  Settings, Power, ShieldAlert,
  Globe, Zap
} from 'lucide-react'

const { Title, Text } = Typography

interface Dormitory {
  key: string
  name: string
  owner: string
  status: 'active' | 'maintenance' | 'offline'
  health: number
  users: number
  lastActive: string
}

const DormitoryManagement: React.FC = () => {
  const [data, setData] = useState<Dormitory[]>([
    { key: '1', name: 'ศศิธร อพาร์ทเม้นท์', owner: 'คุณสมชาย สมบัติ', status: 'active', health: 100, users: 124, lastActive: '2 นาทีที่แล้ว' },
    { key: '2', name: 'พรีเมียร์ ลิฟวิ่ง', owner: 'คุณวิมล รัตนา', status: 'active', health: 98, users: 85, lastActive: '5 นาทีที่แล้ว' },
    { key: '3', name: 'รังสิต ยู-เรสซิเดนท์', owner: 'คุณประเสริฐ ด่านนอก', status: 'maintenance', health: 45, users: 0, lastActive: '1 ชม. ที่แล้ว' },
    { key: '4', name: 'บ้านสวนเพลส', owner: 'คุณกัญญา ศรีกุล', status: 'offline', health: 0, users: 0, lastActive: '2 วันที่แล้ว' },
  ])

  const statusColors = {
    active: 'success',
    maintenance: 'warning',
    offline: 'error'
  }

  const columns = [
    { 
      title: 'ชื่อหอพัก', 
      dataIndex: 'name', 
      key: 'name',
      render: (text: string) => (
        <Space>
           <div style={{ background: '#f8fafc', padding: 8, borderRadius: 10 }}><Building2 size={18} color="#7e22ce" /></div>
           <Text strong>{text}</Text>
        </Space>
      )
    },
    { title: 'เจ้าของหอพัก', dataIndex: 'owner', key: 'owner' },
    { 
      title: 'สถานะระบบ', 
      dataIndex: 'status', 
      key: 'status',
      render: (status: keyof typeof statusColors) => (
        <Badge status={statusColors[status]} text={status.toUpperCase()} />
      ) 
    },
    { title: 'Health', dataIndex: 'health', key: 'health', render: (h: number) => <Tag color={h > 80 ? 'green' : (h > 50 ? 'orange' : 'red')}>{h}%</Tag> },
    { title: 'ผู้ใช้ออนไลน์', dataIndex: 'users', key: 'users' },
    { title: 'กิจกรรมล่าสุด', dataIndex: 'lastActive', key: 'lastActive' },
    { 
      title: 'การจัดการ', 
      key: 'action', 
      render: (record: Dormitory) => (
        <Space>
           <Button type="text" icon={<Settings size={18} />} onClick={() => message.info(`Managing ${record.name}`) } />
           <Button type="text" danger icon={<Power size={18} />} onClick={() => message.warning(`Server Access Locked for ${record.name}`) } />
        </Space>
      ) 
    }
  ]

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
         <div>
            <Title level={2} style={{ margin: 0, fontWeight: 900 }}>ระบบจัดการหอพักหลัก (Dormitory Cloud)</Title>
            <Text type="secondary">ตรวจสอบความเสถียรและควบคุมการเข้าถึงระบบของทุกหอพักร่วมกัน</Text>
         </div>
         <Button type="primary" size="large" icon={<PlusCircle size={20} />} style={{ borderRadius: 14, height: 50, background: '#7e22ce' }}>ลงทะเบียนหอพักใหม่</Button>
      </div>

      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
         {[
            { title: 'หอพักที่ออนไลน์', value: '48/52', icon: <Globe color="#7e22ce" />, color: '#f5f3ff' },
            { title: 'ปริมาณข้อมูลรับส่ง', value: '1.2 TB', icon: <Zap color="#fbbf24" />, color: '#fffbeb' },
            { title: 'ต้องการตรวจสอบด่วน', value: '2 หอพัก', icon: <ShieldAlert color="#ef4444" />, color: '#fef2f2' },
         ].map((stat, i) => (
            <Col xs={24} md={8} key={i}>
               <Card variant="borderless" style={{ background: stat.color, borderRadius: 24 }}>
                  <Space size={16}>
                     <div style={{ background: '#ffffff', width: 50, height: 50, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {stat.icon}
                     </div>
                     <div>
                        <Text type="secondary" style={{ fontSize: 13 }}>{stat.title}</Text>
                        <div style={{ fontSize: 24, fontWeight: 900 }}>{stat.value}</div>
                     </div>
                  </Space>
               </Card>
            </Col>
         ))}
      </Row>

      <Card variant="borderless" style={{ borderRadius: 24, padding: 0, overflow: 'hidden', border: '1px solid #f1f5f9' }} bodyStyle={{ padding: 0 }}>
         <div style={{ padding: '24px', borderBottom: '1px solid #f1f5f9', display: 'flex', gap: 16 }}>
            <Input 
              prefix={<Search size={18} style={{ color: '#94a3b8' }} />} 
              placeholder="ค้นหาตามชื่อหอพักหรือรหัสสมาชิก..." 
              style={{ maxWidth: 400, height: 48, borderRadius: 12, background: '#f8fafc', border: '1px solid #f1f5f9' }}
            />
         </div>
         <Table columns={columns} dataSource={data} pagination={{ pageSize: 8, position: ['bottomCenter'] }} scroll={{ x: 1000 }} />
      </Card>
    </div>
  )
}

export default DormitoryManagement
