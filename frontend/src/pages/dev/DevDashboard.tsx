import React, { useState, useEffect, useRef } from 'react'
import { Card, Row, Col, Statistic, Typography, Space, Progress, Button, Input, Skeleton, message } from 'antd'
import { 
  Users, Terminal, ChevronRight, Lock, LogOut, Cpu, Activity
} from 'lucide-react'
import { motion } from 'framer-motion'

const { Title, Text } = Typography

const DevDashboard: React.FC = () => {
  const [isAuthorized, setIsAuthorized] = useState(() => localStorage.getItem('HORPAY_DEV_AUTH') === 'true')
  const [passwordInput, setPasswordInput] = useState('')
  const [loading, setLoading] = useState(true) // Dynamic Loading State

  const [filterText, setFilterText] = useState('')
  const [commandValue, setCommandValue] = useState('')
  const [isRestarting, setIsRestarting] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [bootProgress, setBootProgress] = useState(0)
  const [bootLines, setBootLines] = useState<string[]>([])
  
  const [terminalLogs, setTerminalLogs] = useState<{id: number, dorm: string, msg: string, time: string, type: string}[]>([
    { id: 0, dorm: 'SYS', msg: 'HorPay OS [v10.0.4.2] Initialized.', time: new Date().toLocaleTimeString(), type: 'SYS' },
  ])

  // 🔄 Initial Load Simulation
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const filteredLogs = terminalLogs.filter(log => 
    !filterText || log.dorm.includes(filterText) || log.msg.includes(filterText) || log.type.includes(filterText.toUpperCase())
  )

  const handleDevLogin = () => {
    if (passwordInput === 'dev1234') {
      setIsAuthorized(true)
      localStorage.setItem('HORPAY_DEV_AUTH', 'true')
      message.success('ล็อกอินสำเร็จ')
    } else {
      message.error('รหัสผ่านไม่ถูกต้อง')
    }
  }

  const handleDevLogout = () => {
    setIsAuthorized(false)
    localStorage.removeItem('HORPAY_DEV_AUTH')
  }

  if (!isAuthorized) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <Card variant="borderless" style={{ width: 400, borderRadius: 24, padding: 32, textAlign: 'center', border: '1px solid #f1f5f9' }}>
            <div style={{ width: 64, height: 64, background: '#f5f3ff', color: '#7e22ce', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><Lock size={32} /></div>
            <Title level={3} style={{ fontWeight: 900 }}>DEVELOPER LOGIN</Title>
            <Input.Password placeholder="Password" style={{ height: 48, borderRadius: 12, marginTop: 16 }} value={passwordInput} onChange={(e) => setPasswordInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleDevLogin()} />
            <Button type="primary" block size="large" style={{ borderRadius: 12, marginTop: 16, background: '#7e22ce', height: 48 }} onClick={handleDevLogin}>เข้าใช้งาน</Button>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <style>{`
        @keyframes terminal-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        .classic-cursor { display: inline-block; width: 4px; height: 24px; background-color: #ffffff; margin-left: 2px; animation: terminal-blink 1s step-end infinite; vertical-align: middle; }
      `}</style>
      
      {/* 🚀 Dynamic 3 Cards Skeletons */}
      <Row gutter={[24, 24]}>
         {[
            { title: 'SERVER_LOAD', value: '12%', icon: <Cpu size={20} color="#7e22ce" /> },
            { title: 'ACTIVE_USERS', value: '42', icon: <Users size={20} color="#2563eb" /> },
            { title: 'SYSTEM_HEALTH', value: '100%', icon: <Activity size={20} color="#10b981" /> },
         ].map((stat, i) => (
            <Col xs={24} md={8} key={i}>
               <Skeleton loading={loading} active avatar paragraph={{ rows: 1 }}>
                  <Card variant="borderless" style={{ borderRadius: 20, border: '1px solid #f1f5f9' }}>
                     <Space size={16}>
                        <div style={{ background: '#f8fafc', padding: 12, borderRadius: 12 }}>{stat.icon}</div>
                        <Statistic title={stat.title} value={stat.value} styles={{ content: { fontWeight: 900, fontSize: 24 } }} />
                     </Space>
                  </Card>
               </Skeleton>
            </Col>
         ))}
      </Row>

      {/* 📟 Dynamic Console Skeleton */}
      <Skeleton loading={loading} active paragraph={{ rows: 10 }}>
        <Card title={<Space><Terminal size={18} /> <Text strong style={{ color: '#ffffff' }}>System Trace Terminal</Text></Space>} variant="borderless" extra={<Button type="text" danger icon={<LogOut size={16} />} onClick={handleDevLogout} style={{ color: '#94a3b8' }}>Logout</Button>} style={{ borderRadius: 24, background: '#0a0a0a', border: '1px solid #1e293b', overflow: 'hidden' }} styles={{ header: { borderBottom: '1px solid #1e293b', background: '#1e293b', padding: '16px 24px' }, body: { padding: 0 } }}>
           <div style={{ height: 440, position: 'relative', overflowY: 'auto', fontFamily: 'monospace', fontSize: 13, lineHeight: 1.5, padding: '24px', display: 'flex', flexDirection: 'column-reverse', background: '#0a0a0a' }}>
              {filteredLogs.map(log => (
                <div key={log.id} style={{ marginBottom: 4, display: 'flex', gap: 16 }}>
                   <Text style={{ color: '#334155', minWidth: 80 }}>{log.time}</Text>
                   <Text style={{ color: '#10b981', minWidth: 40, fontWeight: 700 }}>[{log.type}]</Text>
                   <Text style={{ color: '#f1f5f9' }}>[{log.dorm}] {log.msg}</Text>
                </div>
              ))}
           </div>
           <div style={{ padding: '0 24px 24px 24px', background: '#0a0a0a' }}>
              <div style={{ background: '#111827', borderRadius: 12, padding: '12px 20px', display: 'flex', alignItems: 'center', border: isFocused ? '1px solid #3b82f6' : '1px solid #1e293b' }}>
                 <Text style={{ color: '#10b981', fontWeight: 900, fontSize: 16, marginRight: 8 }}>{'>'}</Text>
                 <Input variant="borderless" onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} style={{ color: '#ffffff', fontFamily: 'monospace', fontSize: 18, padding: 0, fontWeight: 700 }} value={commandValue} onChange={(e) => setCommandValue(e.target.value)} />
              </div>
           </div>
        </Card>
      </Skeleton>
    </div>
  )
}

export default DevDashboard
