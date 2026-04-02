import React, { useState, useEffect } from 'react'
import { Table, Tag, Card, Row, Col, Typography, Input, Button, Space, Skeleton, Avatar, Badge, message, Tooltip } from 'antd'
import { 
  Users, Search, Filter, 
  FileEdit, Trash2, Smartphone, 
  Mail, Calendar, Link, LayoutList, MoreHorizontal
} from 'lucide-react'
import { motion } from 'framer-motion'

const { Title, Text } = Typography

interface TenantRecord {
  key: string
  name: string
  room: string
  phone: string
  contractEnd: string
  status: 'active' | 'expiring' | 'moved-out'
}

const OwnerTenantManagement: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<TenantRecord[]>([
    { key: '1', name: 'คุณสมชาย สมบัติ', room: '101', phone: '081-xxx-xxxx', contractEnd: '2026-10-12', status: 'active' },
    { key: '2', name: 'คุณวิมล รัตนา', room: '201', phone: '089-xxx-xxxx', contractEnd: '2026-05-10', status: 'expiring' },
    { key: '3', name: 'คุณกัญญา ศรีกุล', room: '302', phone: '086-xxx-xxxx', contractEnd: '2027-01-15', status: 'active' },
    { key: '4', name: 'คุณประเสริฐ ด่านนอก', room: 'Moved', phone: '084-xxx-xxxx', contractEnd: '2026-01-01', status: 'moved-out' },
  ])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const columns = [
    { 
      title: 'รายชื่อผู้เช่า', 
      dataIndex: 'name', 
      key: 'name',
      render: (text: string) => (
        <Space size={12}>
           <Avatar style={{ background: '#f5f3ff', color: '#1e40af' }}>{text[0]}</Avatar>
           <Text strong>{text}</Text>
        </Space>
      )
    },
    { title: 'ห้องพัก', dataIndex: 'room', key: 'room', render: (r: string) => <Tag color={r === 'Moved' ? 'default' : 'blue'}>{r}</Tag> },
    { title: 'เบอร์ติดต่อ', dataIndex: 'phone', key: 'phone' },
    { title: 'สิ้นสุดสัญญา', dataIndex: 'contractEnd', key: 'contractEnd', render: (d: string) => <Space><Calendar size={14} /> <Text>{d}</Text></Space> },
    { 
      title: 'สถานะเช่า', 
      dataIndex: 'status', 
      key: 'status',
      render: (s: string) => (
        <Tag color={s === 'active' ? 'green' : (s === 'expiring' ? 'volcano' : 'default')} style={{ borderRadius: 6 }}>
           {s.toUpperCase()}
        </Tag>
      )
    },
    { 
      title: 'เครื่องมือ', 
      key: 'action', 
      fixed: 'right' as const,
      render: (record: TenantRecord) => (
        <Space>
           <Tooltip title="แก้ไขสัญญา"><Button type="text" icon={<FileEdit size={18} />} /></Tooltip>
           <Tooltip title="ประวัติการชำระ"><Button type="text" icon={<Link size={18} />} /></Tooltip>
           <Tooltip title="เพิ่มเติม"><Button type="text" icon={<MoreHorizontal size={18} />} /></Tooltip>
        </Space>
      ) 
    }
  ]

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 }}>
         <div>
            <Title level={2} style={{ margin: 0, fontWeight: 900 }}>จัดการรายชื่อผู้เช่าและสัญญา</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>ฐานข้อมูลผู้พักอาศัยทั้งหมด พร้อมระบบแจ้งเตือนการหมดสัญญาจ้าง</Text>
         </div>
         <Space>
            <Button size="large" icon={<LayoutList size={18} />} style={{ borderRadius: 12, height: 44 }}>ดูสัญญาที่ใกล้หมด</Button>
         </Space>
      </div>

      <Row gutter={[24, 24]}>
         {[
            { title: 'ผู้เช่าที่ใช้งานอยู่', value: '84', icon: <Users color="#1e40af" />, color: '#eff6ff' },
            { title: 'ใกล้หมดสัญญา', value: '5', icon: <FileEdit color="#f59e0b" />, color: '#fffbeb' },
            { title: 'รอคืนค่ามัดจำ', value: '2', icon: <Link color="#7c3aed" />, color: '#f5f3ff' },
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
         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}> 
            <Input prefix={<Search size={18} />} placeholder="ค้นชื่อลูกบ้าน หรือเลขห้อง..." style={{ maxWidth: 400, height: 48, borderRadius: 12, background: '#f8fafc' }} /> 
            <Button icon={<Filter size={18} />} style={{ height: 48, borderRadius: 12 }}>ตัวกรองสถานะ</Button>
         </div>
         <Skeleton loading={loading} active paragraph={{ rows: 10 }}>
            <Table columns={columns} dataSource={data} scroll={{ x: 1000 }} pagination={{ pageSize: 8 }} />
         </Skeleton>
      </Card>
    </div>
  )
}

export default OwnerTenantManagement
