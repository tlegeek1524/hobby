import React, { useState, useEffect } from 'react'
import { Table, Tag, Card, Row, Col, Typography, Input, Button, Space, Skeleton, Avatar, Badge, message } from 'antd'
import { 
  ShieldCheck, Search, UserPlus, 
  Lock, Unlock, Filter, 
  Mail, Smartphone, MoreHorizontal, Users
} from 'lucide-react'

const { Title, Text } = Typography

interface StaffUser {
  key: string
  name: string
  email: string
  phone: string
  role: 'admin' | 'staff' | 'finance'
  status: 'active' | 'suspended'
  lastActive: string
}

const OwnerAccessRights: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<StaffUser[]>([
    { key: '1', name: 'คุณวิมล รัตนา', email: 'wimon.staff@horpay.com', phone: '089-111-4444', role: 'admin', status: 'active', lastActive: '5 นาทีที่แล้ว' },
    { key: '2', name: 'คุณประเสริฐ ด่านนอก', email: 'prasert.staff@horpay.com', phone: '084-555-8888', role: 'staff', status: 'active', lastActive: '2 วันที่แล้ว' },
    { key: '3', name: 'คุณกัญญา ศรีกุล', email: 'kanya.fin@horpay.com', phone: '086-777-9999', role: 'finance', status: 'suspended', lastActive: '1 ชม. ที่แล้ว' },
  ])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const toggleStatus = (record: StaffUser) => {
    const newStatus = record.status === 'active' ? 'suspended' : 'active'
    setData(prev => prev.map(u => u.key === record.key ? { ...u, status: newStatus } : u))
    message.warning(`เปลี่ยนสถานะบัญชีเจ้าหน้าที่สำเร็จ: ${newStatus.toUpperCase()}`)
  }

  const columns = [
    { 
      title: 'รายชื่อเจ้าหน้าที่', 
      dataIndex: 'name', 
      key: 'name',
      render: (text: string) => (
        <Space size={12}>
           <Avatar style={{ background: '#1e40af' }}>{text[0]}</Avatar>
           <div style={{ display: 'flex', flexDirection: 'column' }}>
              <Text strong>{text}</Text>
              <Text type="secondary" style={{ fontSize: 12 }}>HP-STAFF-{Math.floor(Math.random() * 1000)}</Text>
           </div>
        </Space>
      )
    },
    { 
      title: 'บทบาท', 
      dataIndex: 'role', 
      key: 'role',
      render: (role: string) => (
        <Tag color={role === 'admin' ? 'purple' : (role === 'finance' ? 'blue' : 'green')} style={{ borderRadius: 6, fontWeight: 700 }}>
           {role.toUpperCase()}
        </Tag>
      )
    },
    { 
        title: 'ช่องทางติดต่อ', 
        key: 'contact',
        render: (record: StaffUser) => (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
             <Space size={4}><Mail size={14} color="#64748b" /> <Text style={{ fontSize: 13 }}>{record.email}</Text></Space>
             <Space size={4}><Smartphone size={14} color="#64748b" /> <Text style={{ fontSize: 13 }}>{record.phone}</Text></Space>
          </div>
        )
      },
    { 
      title: 'สถานะ', 
      dataIndex: 'status', 
      key: 'status',
      render: (status: string) => <Badge status={status === 'active' ? 'success' : 'error'} text={status === 'active' ? 'ปกติ' : 'ระงับ'} />
    },
    { title: 'เข้าสู่ระบบล่าสุด', dataIndex: 'lastActive', key: 'lastActive' },
    { 
      title: 'จัดการ', 
      key: 'action', 
      fixed: 'right' as const,
      render: (record: StaffUser) => (
        <Space>
           <Button type="text" icon={record.status === 'active' ? <Lock size={18} /> : <Unlock size={18} />} onClick={() => toggleStatus(record)} />
           <Button type="text" icon={<MoreHorizontal size={18} />} />
        </Space>
      ) 
    }
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 }}>
         <div>
            <Title level={2} style={{ margin: 0, fontWeight: 900 }}>จัดการสิทธิ์และเจ้าหน้าที่</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>มอบหมายสิทธิ์ให้ทีมงานของคุณดูแลหอพักร่วมกันอย่างเป็นระบบ</Text>
         </div>
         <Button type="primary" size="large" icon={<UserPlus size={18} />} style={{ borderRadius: 12, height: 48, background: '#1e40af' }}>เพิ่มเจ้าหน้าที่</Button>
      </div>

      <Row gutter={[24, 24]}>
         {[
            { title: 'จำนวนทีมงานทั้งหมด', value: '12', icon: <Users color="#1e40af" />, color: '#eff6ff' },
            { title: 'สิทธิ์ระดับ ADMIN', value: '2', icon: <ShieldCheck color="#7e22ce" />, color: '#f5f3ff' },
            { title: 'บัญชีที่ถูกระงับ', value: '1', icon: <Lock color="#ef4444" />, color: '#fef2f2' },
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
         <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}> 
            <Input prefix={<Search size={18} />} placeholder="ค้นชื่อเจ้าหน้าที่ หรือบทบาท..." style={{ maxWidth: 400, height: 48, borderRadius: 12, background: '#f8fafc' }} /> 
            <Button icon={<Filter size={18} />} style={{ height: 48, borderRadius: 12 }}>ตัวกรองสิทธิ์</Button>
         </div>
         <Skeleton loading={loading} active paragraph={{ rows: 10 }}>
            <Table columns={columns} dataSource={data} scroll={{ x: 1000 }} pagination={{ pageSize: 10 }} />
         </Skeleton>
      </Card>
    </div>
  )
}

export default OwnerAccessRights
