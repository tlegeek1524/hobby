import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Form, Input, Button, Card, Typography, message, Space } from 'antd'
import { motion } from 'framer-motion'
import { LockOutlined, UserOutlined, ArrowRightOutlined } from '@ant-design/icons'
import horpayLogo from '../../assets/image.png'

const { Title, Text, Paragraph } = Typography

interface LoginProps {
  onLogin: (user: any) => void
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const onFinish = (values: any) => {
    setLoading(true)
    
    // Mock Authentication Logic
    setTimeout(() => {
      const { username, password } = values
      let role = ''

      if (username === 'owner' && password === '1234') role = 'owner'
      else if (username === 'staff' && password === '1234') role = 'staff'
      else if (username === 'member' && password === '1234') role = 'member'
      else if (username === 'dev' && password === '1234') role = 'dev'

      if (role) {
        const userData = { username, role }
        localStorage.setItem('horpay_user', JSON.stringify(userData))
        onLogin(userData) // Update global state
        message.success(`ยินดีต้อนรับคุณ ${username.toUpperCase()}`)
        navigate('/')
      } else {
        message.error('ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง (ลอง owner, staff, member / 1234)')
      }
      setLoading(false)
    }, 1000)
  }

  return (
    <div style={{ 
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#f0f4f8', position: 'relative', overflow: 'hidden'
    }}>
      {/* Background Orbs */}
      <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)', filter: 'blur(80px)' }} />
      <div style={{ position: 'absolute', bottom: '-10%', left: '-10%', width: '50%', height: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 70%)', filter: 'blur(100px)' }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <Card 
          style={{ width: 440, borderRadius: 32, boxShadow: '0 40px 80px rgba(0,0,0,0.08)', border: '1px solid rgba(255,255,255,0.6)', padding: '24px 12px' }}
          bordered={false}
        >
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <img src={horpayLogo} alt="Logo" style={{ width: 90, height: 90, marginBottom: 20 }} />
            <Title level={2} style={{ margin: 0, fontWeight: 900, fontSize: '2.5rem', letterSpacing: '-2px' }}>HorPay Login</Title>
            <Paragraph type="secondary" style={{ marginTop: 8, fontWeight: 500 }}>กรุณาเข้าสู่ระบบเพื่อจัดการหอพักของคุณ</Paragraph>
          </div>

          <Form layout="vertical" onFinish={onFinish} size="large">
            <Form.Item name="username" rules={[{ required: true, message: 'กรุณากรอกชื่อผู้ใช้งาน' }]}>
              <Input 
                prefix={<UserOutlined style={{ color: '#94a3b8' }} />} 
                placeholder="Username (owner, staff, member)" 
                style={{ borderRadius: 16, height: 54, border: '2px solid #f1f5f9' }}
              />
            </Form.Item>

            <Form.Item name="password" rules={[{ required: true, message: 'กรุณากรอกรหัสผ่าน' }]}>
              <Input.Password 
                prefix={<LockOutlined style={{ color: '#94a3b8' }} />} 
                placeholder="Password (1234)" 
                style={{ borderRadius: 16, height: 54, border: '2px solid #f1f5f9' }}
              />
            </Form.Item>

            <Form.Item style={{ marginTop: 32 }}>
              <Button 
                type="primary" 
                htmlType="submit" 
                block 
                loading={loading}
                icon={<ArrowRightOutlined />}
                style={{ height: 58, borderRadius: 18, fontSize: '1.1rem', fontWeight: 700, boxShadow: '0 12px 24px rgba(37,99,235,0.2)' }}
              >
                เข้าสู่ระบบ
              </Button>
            </Form.Item>
          </Form>

          <div style={{ textAlign: 'center', marginTop: 24, padding: '16px', background: '#f8fafc', borderRadius: 20 }}>
            <Space direction="vertical" size={0}>
              <Text type="secondary" style={{ fontSize: 13 }}>ทดสอบระบบด้วยบัญชี Mock:</Text>
              <Text strong style={{ fontSize: 13, color: '#2563eb' }}>owner / staff / member (pass: 1234)</Text>
            </Space>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

export default Login
