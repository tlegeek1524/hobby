import React, { useState } from 'react'
import { Card, Input, Button, Form, Typography, Divider, Alert, Grid, Layout, Row, Col } from 'antd'
import { User, Lock, ArrowRight, ShieldCheck, Wrench, Home, Terminal } from 'lucide-react'
import { motion } from 'framer-motion'
import { type UserSession } from '../../App'

const { Title, Text, Paragraph } = Typography
const { useBreakpoint } = Grid

interface LoginProps {
  onLogin: (user: UserSession) => void
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const screens = useBreakpoint()

  // Neutral login logic for all roles
  const handleLogin = (values: { username: string; role: string }) => {
    setLoading(true)
    setError(null)
    
    // Simulate API Delay
    setTimeout(() => {
      const user: UserSession = {
        username: values.username || 'user_demo',
        role: (values.role as UserSession['role']) || 'member'
      }
      localStorage.setItem('horpay_user', JSON.stringify(user))
      onLogin(user)
      setLoading(false)
    }, 800)
  }

  return (
    <Layout style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: screens.xs ? 16 : 40 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ width: '100%', maxWidth: 480 }}
      >
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
           <div style={{ 
               background: '#1d4ed8', 
               width: 64, height: 64, 
               borderRadius: 20, 
               display: 'flex', 
               alignItems: 'center', 
               justifyContent: 'center', 
               margin: '0 auto 20px auto',
               boxShadow: '0 12px 24px rgba(29, 78, 216, 0.2)'
           }}>
              <ShieldCheck color="white" size={32} strokeWidth={2.5} />
           </div>
           <Title level={2} style={{ margin: 0, fontWeight: 900, letterSpacing: '-1px', fontSize: screens.xs ? 32 : 38 }}>HorPay</Title>
           <Text type="secondary" style={{ fontSize: 16, fontWeight: 500 }}>ศูนย์กลางการจัดการและอยู่อาศัย</Text>
        </div>

        <Card 
          variant="borderless" 
          style={{ 
            borderRadius: 32, 
            boxShadow: '0 20px 50px rgba(0,0,0,0.04)', 
            padding: screens.xs ? '8px' : '24px',
            border: '1px solid #f1f5f9'
          }}
        >
          <div style={{ padding: '20px 10px' }}>
            <Title level={4} style={{ marginBottom: 8, fontWeight: 800 }}>ยินดีต้อนรับกลับมา</Title>
            <Paragraph type="secondary" style={{ marginBottom: 32 }}>กรุณาระบุข้อมูลเพื่อเข้าถึงพื้นที่ทำงานของคุณ</Paragraph>

            <Form layout="vertical" onFinish={handleLogin} disabled={loading} size="large">
              <Form.Item 
                label={<Text strong style={{ fontSize: 13 }}>ชื่อผู้ใช้งาน / อีเมล</Text>}
                name="username" 
                rules={[{ required: true, message: 'กรุณากรอกชื่อผู้ใช้งาน' }]}
              >
                <Input 
                  prefix={<User size={18} style={{ color: '#94a3b8', marginRight: 8 }} />} 
                  placeholder="เช่น admin_horpay หรือ tenant_01" 
                  style={{ borderRadius: 16, height: 56 }}
                />
              </Form.Item>

              <Form.Item 
                label={<Text strong style={{ fontSize: 13 }}>รหัสผ่านความปลอดภัย</Text>}
                name="password" 
                initialValue="123456" // Demo purposes
              >
                <Input.Password 
                  prefix={<Lock size={18} style={{ color: '#94a3b8', marginRight: 8 }} />} 
                  placeholder="ระบุรหัสผ่านของคุณ" 
                  style={{ borderRadius: 16, height: 56 }}
                />
              </Form.Item>

              {error && <Alert message={error} type="error" showIcon style={{ marginBottom: 24, borderRadius: 12 }} />}

              <Form.Item style={{ marginTop: 40, marginBottom: 0 }}>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  block 
                  loading={loading}
                  icon={<ArrowRight size={20} />}
                  iconPosition="end"
                  style={{ 
                    height: 60, 
                    borderRadius: 20, 
                    fontSize: 18, 
                    fontWeight: 800,
                    boxShadow: '0 10px 20px rgba(29, 78, 216, 0.2)'
                  }}
                >
                  เข้าสู่ระบบ
                </Button>
              </Form.Item>
            </Form>
          </div>
        </Card>

        {/* Demo Quick Access (Mobile Responsive Buttons) */}
        <div style={{ marginTop: 48 }}>
           <Divider><Text type="secondary" style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>Quick Access Demo</Text></Divider>
           <Row gutter={[12, 12]} style={{ marginTop: 24 }}>
              <Col xs={12} sm={6}>
                 <Button block variant="filled" color="primary" onClick={() => handleLogin({ username: 'เจ้าของหอ (Owner)', role: 'owner' })} style={{ height: 'auto', padding: '16px 8px', borderRadius: 20, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
                    <Home size={20} />
                    <span style={{ fontSize: 11, fontWeight: 700 }}>เจ้าของหอ</span>
                 </Button>
              </Col>
              <Col xs={12} sm={6}>
                 <Button block variant="filled" color="default" onClick={() => handleLogin({ username: 'เจ้าหน้าที่ (Staff)', role: 'staff' })} style={{ height: 'auto', padding: '16px 8px', borderRadius: 20, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
                    <Wrench size={20} />
                    <span style={{ fontSize: 11, fontWeight: 700 }}>พนักงาน</span>
                 </Button>
              </Col>
              <Col xs={12} sm={6}>
                 <Button block variant="filled" color="default" onClick={() => handleLogin({ username: 'ลูกบ้าน (Member)', role: 'member' })} style={{ height: 'auto', padding: '16px 8px', borderRadius: 20, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
                    <User size={20} />
                    <span style={{ fontSize: 11, fontWeight: 700 }}>ลูกบ้าน</span>
                 </Button>
              </Col>
              <Col xs={12} sm={6}>
                 <Button block variant="filled" color="default" onClick={() => handleLogin({ username: 'แอดมิน (Dev)', role: 'dev' })} style={{ height: 'auto', padding: '16px 8px', borderRadius: 20, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
                    <Terminal size={20} />
                    <span style={{ fontSize: 11, fontWeight: 700 }}>นักพัฒนา</span>
                 </Button>
              </Col>
           </Row>
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
           <Text type="secondary" style={{ fontSize: 13 }}>© 2026 HorPay Hub • ระบบบริหารจัดการที่พักอาศัยครบวงจร</Text>
        </div>
      </motion.div>
    </Layout>
  )
}

export default Login
