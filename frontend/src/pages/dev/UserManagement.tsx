import React, { useState, useEffect } from 'react'
import { Table, Tag, Card, Row, Col, Typography, Input, Button, Space, message, Avatar, Badge, Skeleton } from 'antd'
import { 
  User, Search, Lock, 
  Unlock, ShieldCheck, Mail,
  Smartphone, Filter
} from 'lucide-react'

const { Title, Text } = Typography

interface AppUser {
  key: string
  name: string
  email: string
  phone: string
  role: 'owner' | 'staff' | 'tenant'
  status: 'active' | 'suspended'
  dormCount: number
  lastActive: string
}

const UserManagement: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<AppUser[]>([
    { key: '1', name: 'คุณสมชาย สมบัติ', email: 'somchai.s@gmail.com', phone: '081-222-3333', role: 'owner', status: 'active', dormCount: 3, lastActive: '10 นาทีที่แล้ว' },
    { key: '2', name: 'คุณวิมล รัตนา', email: 'wimon.r@horpay.com', phone: '089-111-4444', role: 'owner', status: 'active', dormCount: 1, lastActive: '50 นาทีที่แล้ว' },
    { key: '3', name: 'คุณประเสริฐ ด่านนอก', email: 'prasert.d@yahoo.com', phone: '084-555-8888', role: 'owner', status: 'suspended', dormCount: 1, lastActive: '2 วันที่แล้ว' },
    { key: '4', name: 'คุณกัญญา ศรีกุล', email: 'kanya.s@outlook.com', phone: '086-777-9999', role: 'owner', status: 'active', dormCount: 2, lastActive: '1 ชม. ที่แล้ว' },
  ])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const toggleStatus = (record: AppUser) => {
    const newStatus = record.status === 'active' ? 'suspended' : 'active'
    setData(prev => prev.map(u => u.key === record.key ? { ...u, status: newStatus } : u))
    message.warning(`สถานะบัญชี ${record.name} ถูกเปลี่ยนเป็น: ${newStatus.toUpperCase()}`)
  }

  const columns = [
    { title: 'รายชื่อผู้ใช้', dataIndex: 'name', key: 'name', render: (text: string) => <Space><Avatar style={{ background: '#7e22ce' }}>{text[0]}</Avatar><Text strong>{text}</Text></Space> },
    { title: 'อีเมล', dataIndex: 'email', key: 'email' },
    { title: 'จำนวนหอพัก', dataIndex: 'dormCount', key: 'dormCount', render: (c: number) => <Tag color="blue">{c} หอพัก</Tag> },
    { title: 'สถานะ', dataIndex: 'status', key: 'status', render: (s: string) => <Badge status={s === 'active' ? 'success' : 'error'} text={s === 'active' ? 'บัญชีปกติ' : 'ระงับ'} /> },
    { title: 'การจัดการ', key: 'action', fixed: 'right' as const, render: (record: AppUser) => <Space><Button type="text" icon={record.status === 'active' ? <Lock size={18} /> : <Unlock size={18} />} onClick={() => toggleStatus(record)} /></Space> }
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
         <div>
            <Title level={2} style={{ margin: 0, fontWeight: 900 }}>บัญชีผู้บริหารระบบ</Title>
            <Text type="secondary">ควบคุมสิทธิ์และความปลอดภัยของเจ้าของหอพักระดับองค์กร</Text>
         </div>
      </div>

      <Row gutter={[24, 24]}>
         {[
            { title: 'OWNERS', value: '422', icon: <User color="#7e22ce" />, color: '#f5f3ff' },
            { title: 'SUSPENDED', value: '14', icon: <Lock color="#ef4444" />, color: '#fef2f2' },
            { title: 'VERIFIED', value: '98%', icon: <ShieldCheck color="#10b981" />, color: '#ecfdf5' },
         ].map((stat, i) => (
            <Col xs={24} md={8} key={i}>
               <Skeleton loading={loading} active avatar paragraph={{ rows: 1 }}>
                  <Card variant="borderless" style={{ background: stat.color, borderRadius: 24, padding: '12px' }}>
                     <Space size={16}>
                        <div style={{ background: '#ffffff', width: 50, height: 50, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{stat.icon}</div>
                        <div>
                           <div style={{ color: '#64748b', fontSize: 13 }}>{stat.title}</div>
                           <div style={{ fontSize: 24, fontWeight: 900 }}>{stat.value}</div>
                        </div>
                     </Space>
                  </Card>
               </Skeleton>
            </Col>
         ))}
      </Row>

      <Card variant="borderless" style={{ borderRadius: 24, border: '1px solid #f1f5f9' }} bodyStyle={{ padding: 24 }}>
         <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}> <Input prefix={<Search size={18} />} placeholder="ค้นหารายชื่ออีเมล..." style={{ maxWidth: 400, height: 48, borderRadius: 12, background: '#f8fafc' }} /> </div>
         <Skeleton loading={loading} active paragraph={{ rows: 10 }}>
            <Table columns={columns} dataSource={data} scroll={{ x: 1000 }} pagination={{ pageSize: 5 }} />
         </Skeleton>
      </Card>
    </div>
  )
}

export default UserManagement
