import React from 'react'
import { Result, Button, Space } from 'antd'
import { useNavigate } from 'react-router-dom'
import { HomeOutlined, BuildOutlined } from '@ant-design/icons'

interface PlaceholderProps {
  title: string;
  icon: React.ElementType;
  color: string;
}

const Placeholder: React.FC<PlaceholderProps> = ({ title, icon: Icon, color }) => {
  const navigate = useNavigate()
  return (
    <div style={{ padding: '64px 24px', textAlign: 'center' }}>
      <Result
        icon={<div style={{ background: `${color}15`, padding: 32, borderRadius: '50%', display: 'inline-flex', color: color }}><Icon size={64} /></div>}
        title={<span style={{ fontWeight: 800, fontSize: 32 }}>ส่วนงาน: {title}</span>}
        subTitle="โมดูลนี้กำลังเชื่อมโยงกับฐานข้อมูลทางการเงินแบบ Real-time และจะเปิดใช้งานในแพ็กเกจถัดไป"
        extra={[
          <Space key="extra">
             <Button type="primary" size="large" icon={<HomeOutlined />} onClick={() => navigate('/')} style={{ borderRadius: 12 }}>กลับหน้าหลัก</Button>
             <Button size="large" icon={<BuildOutlined />} style={{ borderRadius: 12 }}>ดู RoadMap</Button>
          </Space>
        ]}
      />
    </div>
  )
}

export default Placeholder
