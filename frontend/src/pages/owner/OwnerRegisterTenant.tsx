import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Typography, Input, Button, Space, Skeleton, Select, DatePicker, message, Steps, Divider, Grid } from 'antd'
import { 
  User, Home, 
  FileText, CreditCard, 
  ArrowRight, ArrowLeft, ShieldCheck, 
  Smartphone, Mail, AlertCircle
} from 'lucide-react'

const { Title, Text } = Typography
const { useBreakpoint } = Grid

const OwnerRegisterTenant: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [currentStep, setCurrentStep] = useState(0)
  const screens = useBreakpoint()
  
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const next = () => setCurrentStep(currentStep + 1)
  const prev = () => setCurrentStep(currentStep - 1)

  const steps = [
    { title: 'ข้อมูลผู้เช่า', icon: <User size={20} /> },
    { title: 'สัญญาและห้องพัก', icon: <Home size={20} /> },
    { title: 'การชำระเงินแรกเข้า', icon: <CreditCard size={20} /> },
    { title: 'ยืนยันข้อมูล', icon: <ShieldCheck size={20} /> },
  ]

  const Step1 = (
    <div style={{ padding: '24px 0' }}>
       <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
             <Text strong>ชื่อ-นามสกุล ผู้เช่า <span style={{ color: '#ef4444' }}>*</span></Text>
             <Input prefix={<User size={18} color="#94a3b8" />} placeholder="กรอกชื่อและนามสกุล" style={{ height: 48, borderRadius: 12, marginTop: 8 }} />
          </Col>
          <Col xs={24} md={12}>
             <Text strong>เลขบัตรประชาชน <span style={{ color: '#ef4444' }}>*</span></Text>
             <Input placeholder="เลขบัตร 13 หลัก" style={{ height: 48, borderRadius: 12, marginTop: 8 }} />
          </Col>
          <Col xs={24} md={12}>
             <Text strong>เบอร์โทรศัพท์ติดต่อ</Text>
             <Input prefix={<Smartphone size={18} color="#94a3b8" />} placeholder="08x-xxx-xxxx" style={{ height: 48, borderRadius: 12, marginTop: 8 }} />
          </Col>
          <Col xs={24} md={12}>
             <Text strong>อีเมล</Text>
             <Input prefix={<Mail size={18} color="#94a3b8" />} placeholder="example@email.com" style={{ height: 48, borderRadius: 12, marginTop: 8 }} />
          </Col>
       </Row>
    </div>
  )

  const Step2 = (
    <div style={{ padding: '24px 0' }}>
        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
             <Text strong>เลือกห้องพัก</Text>
             <Select placeholder="ค้นหาเลขห้อง" style={{ width: '100%', height: 48, marginTop: 8 }} options={[{ value: '102', label: 'ห้อง 102 (ว่าง)' }, { value: '301', label: 'ห้อง 301 (ว่าง)' }]} />
          </Col>
          <Col xs={24} md={12}>
             <Text strong>วันที่เริ่มเข้าพัก</Text>
             <DatePicker style={{ width: '100%', height: 48, borderRadius: 12, marginTop: 8 }} />
          </Col>
          <Col xs={24} md={12}>
             <Text strong>ระยะเวลาสัญญา</Text>
             <Select placeholder="เลือกสัญญา" style={{ width: '100%', height: 48, marginTop: 8 }} options={[{ value: '6', label: '6 เดือน' }, { value: '12', label: '1 ปี' }]} />
          </Col>
       </Row>
    </div>
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 8 }}>
         <div>
            <Title level={2} style={{ margin: 0, fontWeight: 900 }}>ลงทะเบียนผู้เช่าใหม่</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>เตรียมสัญญาและเก็บข้อมูลลูกบ้านใหม่เข้าพักในระบบหอพัก</Text>
         </div>
         <Button icon={<FileText size={18} />} style={{ borderRadius: 12, height: 48 }}>พิมพ์เอกสารสัญญา</Button>
      </div>

      <Skeleton loading={loading} active paragraph={{ rows: 12 }}>
         <Card variant="borderless" style={{ borderRadius: 32, padding: (screens && screens.md) ? '40px' : '20px', border: '1px solid #f1f5f9' }}>
            <Steps 
                current={currentStep} 
                items={steps.map(s => ({ title: s.title, icon: s.icon }))}
                style={{ marginBottom: 40 }}
                responsive={false}
            />
            
            <Divider />
            
            {currentStep === 0 && Step1}
            {currentStep === 1 && Step2}
            {currentStep >= 2 && <div style={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Text type="secondary">ส่วนนี้เป็นข้อมูลตัวอย่างสำหรับการกรอกสัญญา...</Text></div>}
            
            <div style={{ marginTop: 40, display: 'flex', justifyContent: 'space-between' }}>
               <Button 
                   size="large" icon={<ArrowLeft size={18} />} 
                   onClick={prev} disabled={currentStep === 0}
                   style={{ borderRadius: 12, height: 54, padding: '0 32px' }}
                >
                   ย้อนกลับ
                </Button>
               <Button 
                   type="primary" size="large" icon={currentStep === steps.length - 1 ? <ShieldCheck size={18} /> : <ArrowRight size={18} />} 
                   onClick={currentStep === steps.length - 1 ? () => message.success('ลงทะเบียนสำเร็จ!') : next}
                   style={{ borderRadius: 12, height: 54, padding: '0 40px', background: '#1e40af' }}
                >
                   {currentStep === steps.length - 1 ? 'ยืนยันและเปิดสัญญา' : 'ถัดไป'}
                </Button>
            </div>
         </Card>
      </Skeleton>
      
      {!loading && (
        <Card variant="borderless" style={{ background: '#f8fafc', borderRadius: 24, padding: '16px' }}>
            <Space size={12}>
               <div style={{ width: 44, height: 44, background: '#ffffff', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><AlertCircle color="#1e40af" size={24} /></div>
               <div>
                  <Text strong style={{ display: 'block' }}>คำแนะนำ:</Text>
                  <Text type="secondary" style={{ fontSize: 13 }}>กรุณาเตรียมสำเนาบัตรประชาชนของผู้เช่าเพื่อใช้ประกอบการทำสัญญาในขั้นตอนสุดท้าย</Text>
               </div>
            </Space>
        </Card>
      )}
    </div>
  )
}

export default OwnerRegisterTenant
