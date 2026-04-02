import React, { useState, useEffect } from 'react'
import { Table, Tag, Card, Row, Col, Typography, Input, Space, Skeleton } from 'antd'
import { 
  ShieldCheck, Search, Activity, AlertTriangle
} from 'lucide-react'
import { motion } from 'framer-motion'

const { Title, Text } = Typography

const AuditLogs: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [data] = useState([
    { key: '1', time: '04:05:12', dorm: 'ศศิธร อพาร์ทเม้นท์', action: 'Brute Force Attempt', severity: 'critical', details: 'IP: 182.20.1.5' },
    { key: '2', time: '03:50:44', dorm: 'พรีเมียร์ ลิฟวิ่ง', action: 'DB Backup Success', severity: 'low', details: 'Cloud Master' },
    { key: '3', time: '02:22:10', dorm: 'รังสิต ยู-เรสซิเดนท์', action: 'API Access Alert', severity: 'high', details: 'Endpoint: /sys/config' },
  ])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const columns = [
    { title: 'Time', dataIndex: 'time', key: 'time', width: 100 },
    { title: 'Dormitory', dataIndex: 'dorm', key: 'dorm', render: (t: string) => <Text strong>{t}</Text> },
    { title: 'Event', dataIndex: 'action', key: 'action' },
    { 
      title: 'Severity', dataIndex: 'severity', key: 'severity',
      render: (s: string) => <Tag color={s === 'critical' ? 'magenta' : s === 'high' ? 'volcano' : 'blue'}>{s.toUpperCase()}</Tag>
    },
    { title: 'Details', dataIndex: 'details', key: 'details', render: (d: string) => <Text type="secondary">{d}</Text> }
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
         <div>
            <Title level={2} style={{ margin: 0, fontWeight: 900 }}>Audit Logs</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>บันทึกเหตุการณ์ความปลอดภัยย้อนหลัง</Text>
         </div>
      </div>

      <Row gutter={[24, 24]}>
         {[
            { title: 'EVENTS', value: '14,204', icon: <Activity color="#2563eb" /> },
            { title: 'THREATS', value: '42', icon: <AlertTriangle color="#ef4444" /> },
            { title: 'INTEGRITY', value: '100%', icon: <ShieldCheck color="#10b981" /> },
         ].map((stat, i) => (
            <Col xs={24} md={8} key={i}>
               <Skeleton loading={loading} active avatar paragraph={{ rows: 1 }}>
                  <Card variant="borderless" style={{ background: '#f8fafc', borderRadius: 24 }}>
                     <Space size={16}>
                        <div style={{ background: '#ffffff', width: 44, height: 44, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{stat.icon}</div>
                        <div>
                           <div style={{ color: '#64748b', fontSize: 12 }}>{stat.title}</div>
                           <div style={{ fontSize: 20, fontWeight: 900 }}>{stat.value}</div>
                        </div>
                     </Space>
                  </Card>
               </Skeleton>
            </Col>
         ))}
      </Row>

      <Card 
         variant="borderless" 
         style={{ borderRadius: 24, overflow: 'hidden', border: '1px solid #f1f5f9' }} 
         bodyStyle={{ padding: 24 }}
         title={<Input prefix={<Search size={16} />} placeholder="Quick search..." variant="borderless" style={{ width: 250, background: '#f8fafc', borderRadius: 10 }} />}
      >
         <Skeleton loading={loading} active paragraph={{ rows: 10 }} title={{ width: '40%' }}>
            <Table columns={columns} dataSource={data} pagination={false} scroll={{ x: 800 }} />
         </Skeleton>
      </Card>
    </div>
  )
}

export default AuditLogs
