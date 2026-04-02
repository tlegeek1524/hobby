import { useState, useEffect } from 'react'
import { Form, Input, Select, DatePicker, Button, Card, Typography, Space, Alert, Row, Col, Divider } from 'antd'
import { UserAddOutlined, SaveOutlined, PhoneOutlined, HomeOutlined } from '@ant-design/icons'

const { Title } = Typography

interface Room {
  id: number;
  roomNumber: string;
  type: string;
  price: number;
  tenantName?: string;
  tenantCount: number;
}

interface RegisterFormValues {
  name: string;
  phone: string;
  startDate: unknown;
  room: string;
}

const RegisterTenant = () => {
  const [availableRooms, setAvailableRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [form] = Form.useForm<RegisterFormValues>()

  useEffect(() => {
    fetchVacantRooms()
  }, [])

  const fetchVacantRooms = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:3000/rooms')
      const data = await response.json()
      const vacant = data.filter((r: Room) => !r.tenantName || r.tenantCount === 0)
      setAvailableRooms(vacant)
    } finally { setLoading(false) }
  }

  const onFinish = async (values: RegisterFormValues) => {
    try {
      setLoading(true)
      // values.room here is the room ID
      await fetch(`http://localhost:3000/rooms/${values.room}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tenantName: values.name,
          tenantCount: 1, // Default to 1 for new registration
        })
      })
      
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
      form.resetFields()
      fetchVacantRooms() // Refresh list
    } catch (err) {
      console.error('Failed to register tenant', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Card 
        title={<Space orientation="horizontal"><UserAddOutlined style={{ color: '#2563eb' }} /> ลงทะเบียนลูกบ้านเข้าพักใหม่</Space>}
        variant="borderless"
        style={{ borderRadius: 12 }}
      >
        {success && (
          <Alert 
            message="ลงทะเบียนสำเร็จ" 
            description="ข้อมูลลูกบ้านถูกบันทึกเข้าสู่ระบบ และสถานะห้องพักถูกอัปเดตเรียบร้อยแล้ว" 
            type="success" 
            showIcon 
            style={{ marginBottom: 24, borderRadius: 12 }} 
          />
        )}
        
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Title level={4} style={{ marginBottom: 24 }}>ข้อมูลพื้นฐานลูกบ้าน</Title>
          
          <Form.Item label="ชื่อ-นามสกุล ลูกบ้าน" name="name" rules={[{ required: true }]}>
            <Input placeholder="ระบุชื่อจริง-นามสกุล" size="large" style={{ borderRadius: 8 }} />
          </Form.Item>

          <Row gutter={16}>
             <Col span={12}>
                <Form.Item label="เบอร์โทรศัพท์ติดต่อ" name="phone" rules={[{ required: true }]}>
                   <Input prefix={<PhoneOutlined />} placeholder="0xx-xxx-xxxx" size="large" style={{ borderRadius: 8 }} />
                </Form.Item>
             </Col>
             <Col span={12}>
                <Form.Item label="วันที่เริ่มทำสัญญาเช่า" name="startDate" rules={[{ required: true }]}>
                   <DatePicker style={{ width: '100%', borderRadius: 8 }} size="large" />
                </Form.Item>
             </Col>
          </Row>

          <Form.Item label="เลือกห้องพักที่ว่าง" name="room" rules={[{ required: true }]}>
            <Select 
                placeholder={loading ? "กำลังโหลดข้อมูลห้อง..." : "เลือกหมายเลขห้อง"} 
                size="large" 
                style={{ borderRadius: 8 }}
                suffixIcon={<HomeOutlined />}
            >
              {availableRooms.map(r => (
                <Select.Option key={r.id} value={r.id}>ห้อง {r.roomNumber} ({r.type} - ฿{r.price.toLocaleString()})</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Divider dashed />

          <Form.Item style={{ marginBottom: 0 }}>
             <Button type="primary" htmlType="submit" size="large" block icon={<SaveOutlined />} style={{ height: 52, borderRadius: 12 }}>
                ยืนยันการจดทะเบียนผู้เช่า
             </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default RegisterTenant
