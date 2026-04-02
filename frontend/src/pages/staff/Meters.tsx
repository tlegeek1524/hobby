import React, { useState } from 'react'
import { Card, Table, Typography, Space, Input, Button, Alert, Tag } from 'antd'
import { 
  ThunderboltOutlined, ExperimentOutlined, SaveOutlined, 
  HistoryOutlined, CheckCircleOutlined 
} from '@ant-design/icons'

const { Title, Text } = Typography

interface MeterRecord {
  key: string;
  room: string;
  elec_prev: number;
  water_prev: number;
}

const Meters: React.FC = () => {
  const [success, setSuccess] = useState(false)
  const [meterValues, setMeterValues] = useState<Record<string, { elec: string, water: string }>>({
    '1': { elec: '', water: '' },
    '2': { elec: '', water: '' },
    '3': { elec: '', water: '' },
  })

  const handleInputChange = (roomKey: string, field: 'elec' | 'water', value: string) => {
    setMeterValues(prev => ({
      ...prev,
      [roomKey]: {
        ...prev[roomKey],
        [field]: value
      }
    }))
  }

  const columns = [
    { title: 'หมายเลขห้อง', dataIndex: 'room', key: 'room', render: (text: string) => <Tag color="blue">ROOM {text}</Tag> },
    { 
      title: 'มิเตอร์ไฟ (Electricity)', 
      dataIndex: 'elec_prev', 
      key: 'elec', 
      render: (prev: number, record: MeterRecord) => (
        <Space orientation="vertical" style={{ width: '100%' }}>
           <Text type="secondary" style={{ fontSize: 11 }}>ครั้งที่แล้ว: {prev}</Text>
           <Input 
             placeholder="ระบุเลขปัจจุบัน" 
             prefix={<ThunderboltOutlined style={{ color: '#faad14' }} />} 
             style={{ borderRadius: 10 }} 
             value={meterValues[record.key]?.elec || ''}
             onChange={(e) => handleInputChange(record.key, 'elec', e.target.value)}
           />
        </Space>
      ) 
    },
    { 
      title: 'มิเตอร์น้ำ (Water)', 
      dataIndex: 'water_prev', 
      key: 'water', 
      render: (prev: number, record: MeterRecord) => (
        <Space orientation="vertical" style={{ width: '100%' }}>
           <Text type="secondary" style={{ fontSize: 11 }}>ครั้งที่แล้ว: {prev}</Text>
           <Input 
             placeholder="ระบุเลขปัจจุบัน" 
             prefix={<ExperimentOutlined style={{ color: '#1890ff' }} />} 
             style={{ borderRadius: 10 }} 
             value={meterValues[record.key]?.water || ''}
             onChange={(e) => handleInputChange(record.key, 'water', e.target.value)}
           />
        </Space>
      ) 
    },
  ]

  const dataSource = [
    { key: '1', room: '101', elec_prev: 1250, water_prev: 420 },
    { key: '2', room: '102', elec_prev: 520, water_prev: 180 },
    { key: '3', room: '103', elec_prev: 980, water_prev: 310 },
  ]

  return (
    <div className="animate-fade-in" style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <Title level={2} style={{ margin: 0 }}>บันทึกมิเตอร์รายยูนิต</Title>
            <Text type="secondary">โปรดบันทึกตัวเลขตามมิเตอร์จริงสำหรับการคำนวณบิลรอบปัจจุบัน</Text>
         </div>
         <Space>
            <Button size="large" icon={<HistoryOutlined />}>ประวัติย้อนหลัง</Button>
            <Button type="primary" size="large" icon={<SaveOutlined />} onClick={() => { setSuccess(true); setTimeout(() => setSuccess(false), 3000); }} style={{ height: 48, borderRadius: 12 }}>บันทึกข้อมูลทั้งหมด</Button>
         </Space>
      </div>

      {success && (
        <Alert 
          message="บันทึกข้อมูลเรียบร้อยแล้ว" 
          description="ระบบได้ทำการประมวลผลมิเตอร์ของวันนี้เรียบร้อย ข้อมูลจะถูกส่งไปยังระบบการเงินเพื่อเตรียมออกบิล"
          type="success" 
          showIcon 
          closable 
          style={{ borderRadius: 16 }}
        />
      )}

      <Card variant="borderless" style={{ borderRadius: 12 }}>
        <Table columns={columns} dataSource={dataSource} pagination={false} style={{ background: 'transparent' }} />
      </Card>

      <Card variant="borderless" style={{ background: '#f1f5f9', borderRadius: 12, textAlign: 'center', border: '1px solid #e2e8f0' }}>
         <Space orientation="vertical" align="center">
            <CheckCircleOutlined style={{ color: '#16a34a', fontSize: 32 }} />
            <Text strong>อัปเกรดความรวดเร็วด้วย Scan Meter QR</Text>
            <Text type="secondary" style={{ fontSize: 13 }}>ในรอบถัดไป ช่างสามารถใช้มือถือสแกน QR Code หน้าห้องเพื่อดึงตัวเลขมิเตอร์อัตโนมัติได้ทันที</Text>
         </Space>
      </Card>
    </div>
  )
}

export default Meters
