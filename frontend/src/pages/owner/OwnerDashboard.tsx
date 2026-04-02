import React, { useState, useEffect } from 'react'
import { 
  Card, Col, Row, Statistic, Table, Button, Space, Tag, 
  Input, Form, Modal, Typography, Divider, Badge, Select, Timeline, InputNumber 
} from 'antd'
import { 
  PlusOutlined, TeamOutlined, HomeOutlined, 
  SearchOutlined, EyeOutlined, FilterOutlined, 
  ArrowUpOutlined 
} from '@ant-design/icons'

const { Title, Text, Paragraph } = Typography

interface PaymentRecord {
  month: string;
  amount: number;
  status: string;
}

interface Room {
  id: number; roomNumber: string; price: number; width: number;
  type: string; amenities: string[]; tenantCount: number;
  tenantName?: string; payments?: PaymentRecord[];
}

interface AddRoomValues {
  roomNumber: string;
  price: number;
  type: string;
  amenities?: string;
}

const OwnerDashboard: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null)
  const [searchText, setSearchText] = useState('')
  
  const [form] = Form.useForm()

  useEffect(() => {
    fetchRooms()
  }, [])

  const filteredRooms = rooms.filter(room => 
    room.roomNumber.toLowerCase().includes(searchText.toLowerCase())
  )

  const fetchRooms = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:3000/rooms')
      const data = await response.json()
      setRooms(data)
    } catch (err) { console.error('Failed to fetch rooms', err) }
    finally { setLoading(false) }
  }

  const handleAddRoom = async (values: AddRoomValues) => {
    try {
      const amenitiesArr = values.amenities ? values.amenities.split(',').map((s: string) => s.trim()) : []
      await fetch('http://localhost:3000/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...values, 
          price: Number(values.price),
          amenities: amenitiesArr 
        })
      })
      fetchRooms()
      setShowAddModal(false)
      form.resetFields()
    } catch (err) { console.error('Failed to add room', err) }
  }

  const columns = [
    { 
      title: 'หมายเลขห้อง', 
      dataIndex: 'roomNumber', 
      key: 'roomNumber', 
      render: (text: string) => <Tag color="blue" style={{ fontSize: 13, fontWeight: 700 }}>ROOM {text}</Tag> 
    },
    { title: 'ประเภท', dataIndex: 'type', key: 'type' },
    { 
      title: 'ราคา/เดือน', 
      dataIndex: 'price', 
      key: 'price', 
      render: (text: number) => <Text strong>฿{text.toLocaleString()}</Text> 
    },
    { 
      title: 'สถานะ', 
      dataIndex: 'tenantCount', 
      key: 'status',
      render: (count: number) => (
        <Badge 
            status={count === 0 ? 'success' : 'error'} 
            text={count === 0 ? 'ห้องว่าง (Vacant)' : 'มีผู้เช่า (Not Vacant)'} 
        />
      )
    },
    { 
      title: 'การจัดการ', 
      key: 'action', 
      render: (_: unknown, record: Room) => (
        <Button size="small" icon={<EyeOutlined />} onClick={() => setSelectedRoom(record)} />
      ) 
    },
  ]

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* HEADER SECTION */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <Title level={2} style={{ margin: 0 }}>ภาพรวมหอพัก</Title>
          <Text type="secondary">Dashboard Overview • อัปเดตล่าสุด: {new Date().toLocaleTimeString()}</Text>
        </div>
        <Button type="primary" size="large" icon={<PlusOutlined />} onClick={() => setShowAddModal(true)} style={{ height: 48, borderRadius: 12 }}>
          เพิ่มยูนิตห้องพักใหม่
        </Button>
      </div>

      {/* STATS SECTION */}
      <Row gutter={[24, 24]}>
        <Col xs={24} md={8}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
             <Statistic title="จำนวนห้องทั้งหมด" value={rooms.length} prefix={<HomeOutlined style={{ color: '#2563eb' }} />} valueStyle={{ fontWeight: 800 }} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
             <Statistic title="ผู้เช่าปัจจุบัน" value={rooms.filter(r => r.tenantCount > 0).length} prefix={<TeamOutlined style={{ color: '#16a34a' }} />} valueStyle={{ fontWeight: 800 }} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card bordered={false} style={{ borderRadius: 12 }}>
             <Statistic 
                title="รายได้คาดการณ์ (เดือนนี้)" 
                value={rooms.filter(r => r.tenantCount > 0).reduce((acc, r) => acc + r.price, 0)} 
                prefix={<ArrowUpOutlined style={{ color: '#eb2f96' }} />} 
                suffix="฿"
                valueStyle={{ fontWeight: 800, color: '#eb2f96' }} 
             />
          </Card>
        </Col>
      </Row>

      {/* TABLE SECTION */}
      <Card 
        title={<Space><FilterOutlined /> รายการยูนิตห้องพัก</Space>} 
        extra={
          <Input 
            prefix={<SearchOutlined />} 
            placeholder="ค้นหาตามเลขห้อง..." 
            style={{ width: 250, borderRadius: 8 }} 
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        }
        bordered={false}
        style={{ borderRadius: 12 }}
      >
        <Table 
            columns={columns} 
            dataSource={filteredRooms} 
            loading={loading} 
            pagination={{ pageSize: 8 }} 
            rowKey="id"
        />
      </Card>

      {/* MODAL: ADD ROOM */}
      <Modal
        title="เพิ่มข้อมูลห้องพักใหม่"
        open={showAddModal}
        onCancel={() => setShowAddModal(false)}
        footer={null}
        destroyOnClose
        centered
      >
        <Form form={form} layout="vertical" onFinish={handleAddRoom} style={{ marginTop: 24 }}>
          <Row gutter={16}>
             <Col span={12}>
                <Form.Item label="หมายเลขห้อง" name="roomNumber" rules={[{ required: true }]}>
                   <Input placeholder="เช่น 101" style={{ borderRadius: 10 }} />
                </Form.Item>
             </Col>
             <Col span={12}>
                <Form.Item label="ราคาเช่า/เดือน" name="price" rules={[{ required: true }]}>
                   <InputNumber 
                      placeholder="฿" 
                      style={{ width: '100%', borderRadius: 10 }} 
                      formatter={(value) => `฿ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                      parser={(value) => value!.replace(/฿\s?|(,*)/g, '')}
                   />
                </Form.Item>
             </Col>
          </Row>
          <Form.Item label="ประเภทห้อง" name="type" initialValue="Fan">
             <Select style={{ borderRadius: 10 }}>
                <Select.Option value="Fan">พัดลม (Fan World)</Select.Option>
                <Select.Option value="Air">แอร์ (Superior Air)</Select.Option>
                <Select.Option value="Suite">ห้องครอบครัว (Suite)</Select.Option>
             </Select>
          </Form.Item>
          <Form.Item label="สิ่งอำนวยความสะดวก (แยกด้วยจุลภาค)" name="amenities">
             <Input placeholder="แอร์, ตู้เสื้อผ้า, เตียง..." style={{ borderRadius: 10 }} />
          </Form.Item>
          <Form.Item style={{ marginBottom: 0, marginTop: 12 }}>
             <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
                <Button onClick={() => setShowAddModal(false)}>ยกเลิก</Button>
                <Button type="primary" htmlType="submit">บันทึกข้อมูล</Button>
             </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* MODAL: ROOM DETAIL */}
      <Modal
        title={selectedRoom ? `รายละเอียดห้อง: ${selectedRoom.roomNumber}` : ''}
        open={!!selectedRoom}
        onCancel={() => setSelectedRoom(null)}
        footer={null}
        centered
      >
        {selectedRoom && (
           <div style={{ marginTop: 16 }}>
              <Paragraph><strong>ผู้เช่าปัจจุบัน:</strong> {selectedRoom.tenantName || 'ไม่มีข้อมูล (ห้องว่าง)'}</Paragraph>
              <Divider dashed orientation="left">ประวัติการเงินย้อนหลัง</Divider>
              <Timeline
                items={
                  selectedRoom.payments && selectedRoom.payments.length > 0 
                  ? selectedRoom.payments.map((p: PaymentRecord) => ({
                      color: p.status === 'paid' ? 'green' : 'red',
                      children: `ชำระค่าห้อง ${p.month}: ฿${p.amount.toLocaleString()} ${p.status === 'paid' ? '✅' : '❌'}`
                    }))
                  : [
                      { color: 'gray', children: 'ยังไม่มีประวัติการชำระเงิน' }
                    ]
                }
              />
           </div>
        )}
      </Modal>
    </div>
  )
}

export default OwnerDashboard
