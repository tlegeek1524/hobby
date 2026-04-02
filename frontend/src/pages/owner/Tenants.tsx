import React, { useState } from 'react'
import { Card, Table, Tag, Button, Space, Input } from 'antd'
import { Trash2, Users, Search } from 'lucide-react'

const Tenants: React.FC = () => {
  const [tenants] = useState([
    { id: 1, name: 'สมชาย รักษ์ดี', room: '101', phone: '081-xxx-xxxx', status: 'ปกติ' },
    { id: 2, name: 'วิไลลักษณ์ สุขใจ', room: '202', phone: '082-xxx-xxxx', status: 'ค้างชำระ' },
    { id: 3, name: 'กิตติพงษ์ ทองคำ', room: '305', phone: '083-xxx-xxxx', status: 'ปกติ' },
  ])

  const columns = [
    { 
       title: 'ชื่อ-นามสกุล', 
       dataIndex: 'name', 
       key: 'name', 
       render: (text: string) => <span style={{ fontWeight: 600 }}>{text}</span> 
    },
    { 
       title: 'ห้อง', 
       dataIndex: 'room', 
       key: 'room', 
       render: (text: string) => <Tag color="blue" variant="filled">ROOM {text}</Tag> 
    },
    { title: 'เบอร์โทร', dataIndex: 'phone', key: 'phone' },
    { 
       title: 'สถานะ', 
       dataIndex: 'status', 
       key: 'status',
       render: (status: string) => (
         <Tag color={status === 'ปกติ' ? 'success' : 'error'} variant="filled">{status}</Tag>
       )
    },
    { 
       title: 'จัดการ', 
       key: 'action', 
       align: 'center' as const,
       render: () => (
         <Button type="text" danger icon={<Trash2 size={16} />} />
       ) 
    },
  ]

  return (
    <Card 
        className="animate-fade-in"
        title={<Space orientation="horizontal"><Users size={20} style={{ color: '#2563eb' }} /> ฐานข้อมูลลูกบ้านปัจจุบัน</Space>}
        extra={<Input prefix={<Search size={14} />} placeholder="ค้นหาลูกบ้าน..." style={{ width: 220, borderRadius: 8 }} />}
        variant="borderless"
        style={{ borderRadius: 12 }}
    >
      <Table 
        columns={columns} 
        dataSource={tenants} 
        rowKey="id" 
        pagination={{ pageSize: 10 }}
      />
    </Card>
  )
}

export default Tenants
