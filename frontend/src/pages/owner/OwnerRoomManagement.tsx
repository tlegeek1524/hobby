import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Typography, Input, Button, Space, Skeleton, Badge, Tag, message } from 'antd'
import { 
  Home, Search, PlusCircle, 
  Settings, User, Filter, 
  ArrowRight, AlertCircle, LayoutGrid, List
} from 'lucide-react'
import { motion } from 'framer-motion'

const { Title, Text } = Typography

interface Room {
  id: string
  number: string
  type: 'ห้องพัดลม' | 'ห้องแอร์' | 'ห้อง VIP'
  status: 'available' | 'occupied' | 'maintenance' | 'reserved'
  tenant?: string
  price: number
}

const OwnerRoomManagement: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  
  const [rooms, setRooms] = useState<Room[]>([
    { id: '1', number: '101', type: 'ห้องพัดลม', status: 'occupied', tenant: 'คุณสมชาย', price: 3500 },
    { id: '2', number: '102', type: 'ห้องพัดลม', status: 'available', price: 3500 },
    { id: '3', number: '201', type: 'ห้องแอร์', status: 'occupied', tenant: 'คุณวิมล', price: 5500 },
    { id: '4', number: '202', type: 'ห้องแอร์', status: 'maintenance', price: 5500 },
    { id: '5', number: '301', type: 'ห้อง VIP', status: 'available', price: 8500 },
    { id: '6', number: '302', type: 'ห้อง VIP', status: 'occupied', tenant: 'คุณกัญญา', price: 8500 },
  ])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const statusColors = {
    available: '#10b981',
    occupied: '#1e40af',
    maintenance: '#f59e0b',
    reserved: '#7c3aed'
  }

  const statusText = {
    available: 'ว่าง',
    occupied: 'มีผู้เช่า',
    maintenance: 'ซ่อมบำรุง',
    reserved: 'จองแล้ว'
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 }}>
         <div>
            <Title level={2} style={{ margin: 0, fontWeight: 900 }}>จัดการห้องพักและอาคาร</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>บริหารจัดการสถานะห้องพักและข้อมูลยูนิตรายห้องทั้งหมด</Text>
         </div>
         <Space>
            <Button 
                icon={viewMode === 'grid' ? <List size={18} /> : <LayoutGrid size={18} />} 
                style={{ borderRadius: 12, height: 48 }}
                onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            >
                {viewMode === 'grid' ? 'ดูแบบรายการ' : 'ดูแบบผังห้อง'}
            </Button>
            <Button type="primary" size="large" icon={<PlusCircle size={18} />} style={{ borderRadius: 12, height: 48, background: '#1e40af' }}>เพิ่มห้องพัก</Button>
         </Space>
      </div>

      <Row gutter={[24, 24]}>
         {[
            { title: 'ห้องทั้งหมด', value: '48', icon: <Home color="#1e40af" />, color: '#eff6ff' },
            { title: 'ห้องว่างพร้อมอยู่', value: '12', icon: <PlusCircle color="#10b981" />, color: '#ecfdf5' },
            { title: 'รอการซ่อมบำรุง', value: '2', icon: <AlertCircle color="#f59e0b" />, color: '#fffbeb' },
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
            <Input prefix={<Search size={18} />} placeholder="ค้นหาตามเลขห้อง..." style={{ maxWidth: 400, height: 48, borderRadius: 12, background: '#f8fafc' }} /> 
            <Button icon={<Filter size={18} />} style={{ height: 48, borderRadius: 12 }}>สถานะ (ทั้งหมด)</Button>
         </div>
         
         <Row gutter={[16, 16]}>
            {rooms.map((room) => (
               <Col xs={24} sm={12} md={8} lg={6} key={room.id}>
                  <Skeleton loading={loading} active paragraph={{ rows: 2 }}>
                     <Card 
                        hoverable 
                        style={{ borderRadius: 20, borderTop: `6px solid ${statusColors[room.status]}` }}
                        bodyStyle={{ padding: '24px' }}
                     >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                           <div>
                              <Title level={4} style={{ margin: 0, fontWeight: 900 }}>{room.number}</Title>
                              <Tag color="default" style={{ marginTop: 4, borderRadius: 6 }}>{room.type}</Tag>
                           </div>
                           <Badge color={statusColors[room.status]} text={statusText[room.status]} style={{ fontWeight: 700 }} />
                        </div>
                        
                        <div style={{ marginTop: 24, padding: '12px', background: '#f8fafc', borderRadius: 12 }}>
                           <Space>
                              <User size={16} color="#64748b" />
                              <Text style={{ fontSize: 13, color: '#64748b' }}>{room.tenant || 'ไม่มีผู้เช่า'}</Text>
                           </Space>
                        </div>
                        
                        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                           <Text strong style={{ fontSize: 16, color: '#1e40af' }}>฿{room.price.toLocaleString()}/ด.</Text>
                           <Button type="text" shape="circle" icon={<ArrowRight size={18} />} onClick={() => message.info(`Details for ${room.number}`) } />
                        </div>
                     </Card>
                  </Skeleton>
               </Col>
            ))}
         </Row>
      </Card>
    </div>
  )
}

export default OwnerRoomManagement
