import React, { useEffect, useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, Row, Col, Typography, Space, Tag } from 'antd'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BarChart3, Briefcase, User, ArrowRight, LogOut, Terminal
} from 'lucide-react'

// ── IMPORT LOGO FROM SRC/ASSETS ──
import horpayLogo from '../../assets/image.png'

const { Title, Paragraph, Text } = Typography

/** 
 * ─── LOADING CUTSCENE (SRC ASSETS VERSION) ───
 */
const LoadingCutscene: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const logoImageRef = useRef<HTMLImageElement | null>(null)
  const rafRef    = useRef<number>(0)
  const phaseRef  = useRef<'idle' | 'shrink' | 'stretch' | 'fall' | 'done'>('idle')
  const t0Ref     = useRef<number | null>(null)
  const spinRef   = useRef({ a1: 0 })

  useEffect(() => {
    const img = new Image()
    img.src = horpayLogo
    img.onload = () => { logoImageRef.current = img }
  }, [])

  const paint = useCallback(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: true })!; const dpr = window.devicePixelRatio || 1
    const W = canvas.width / dpr; const H = canvas.height / dpr; const CX = W / 2; const CY = H / 2
    const MAX_R = Math.sqrt(CX * CX + CY * CY) * 1.05

    const drawRealLogo = (x: number, y: number, size: number, alpha: number) => {
        if (!logoImageRef.current) return
        ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); 
        ctx.beginPath(); ctx.arc(0, 0, size/2 + size * 0.1, 0, Math.PI * 2); ctx.fillStyle = 'white'; ctx.fill()
        ctx.drawImage(logoImageRef.current, -size/2, -size/2, size, size); ctx.restore()
    }

    const drawSpinner = (x: number, y: number, r: number, angle: number, alpha: number) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(angle)
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 3; ctx.stroke()
      ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 1.5); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore()
    }

    const now = performance.now(); if (!t0Ref.current) t0Ref.current = now; const elapsed = (now - t0Ref.current) / 1000; ctx.clearRect(0, 0, W, H)

    if (phaseRef.current === 'idle') {
      ctx.fillStyle = "#2563eb"; ctx.fillRect(0, 0, W, H); spinRef.current.a1 += 0.05
      drawSpinner(CX, CY - 40, 70, spinRef.current.a1, 1); drawRealLogo(CX, CY - 40, 90, 1)
      ctx.save(); ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.font = '900 48px "Inter", sans-serif'; ctx.fillText("HorPay", CX, CY + 80)
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = '800 12px "Inter", sans-serif'; ctx.letterSpacing = '0.3em' as any
      ctx.fillText("DORMITORY MANAGEMENT", CX, CY + 108); ctx.restore()
      if (elapsed > 2.5) { phaseRef.current = 'shrink'; t0Ref.current = null }
    } else if (phaseRef.current === 'shrink') {
      const p = clamp((now - t0Ref.current!) / 700, 0, 1); const r = lerp(MAX_R, 14, easeIn3(p))
      ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, r, 0, Math.PI * 2); ctx.fillStyle = "#2563eb"; ctx.fill(); ctx.restore()
      if (p >= 1) { phaseRef.current = 'stretch'; t0Ref.current = null }
    } else if (phaseRef.current === 'stretch') {
      const p = clamp((now - t0Ref.current!) / 180, 0, 1); const e = easeOut3(p)
      ctx.save(); ctx.translate(CX, CY); ctx.fillStyle = "#2563eb"
      ctx.beginPath(); ctx.ellipse(0, 0, 14 * lerp(1, 1.8, e), 14 * lerp(1, 0.7, e), 0, 0, Math.PI * 2); ctx.fill(); ctx.restore()
      if (p >= 1) { phaseRef.current = 'fall'; t0Ref.current = null }
    } else if (phaseRef.current === 'fall') {
      const p = clamp((now - t0Ref.current!) / 550, 0, 1); const fallE = easeInQ(p); const dropY = lerp(CY, H + 150, fallE)
      const sp = easeOut3(clamp(p * 1.5, 0, 1)); const sx = lerp(1.8, 0.7, sp); const sy = lerp(0.7, 2.2, sp)
      ctx.save(); ctx.translate(CX, dropY); ctx.fillStyle = "#2563eb"
      ctx.beginPath(); ctx.ellipse(0, 0, 14 * sx, 14 * sy, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore()
      if (p >= 1) { onComplete(); return }
    }
    rafRef.current = requestAnimationFrame(paint)
  }, [onComplete])

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current; if (!canvas) return
      const dpr = window.devicePixelRatio || 1; const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width * dpr; canvas.height = height * dpr
      canvas.getContext('2d')!.scale(dpr, dpr)
    }
    handleResize(); rafRef.current = requestAnimationFrame(paint)
    window.addEventListener('resize', handleResize)
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener('resize', handleResize) }
  }, [paint])

  return <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 9999, display: 'block' }} />
}

interface PortalProps {
  onLogout: () => void;
}

const Portal: React.FC<PortalProps> = ({ onLogout }) => {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('horpay_loaded'))
  const [revealed, setRevealed] = useState(() => !!sessionStorage.getItem('horpay_loaded'))

  const user = JSON.parse(localStorage.getItem('horpay_user') || '{"role": "none"}')

  const handleDropletGone = useCallback(() => {
    sessionStorage.setItem('horpay_loaded', 'true'); setLoading(false)
    setTimeout(() => setRevealed(true), 100)
  }, [])

  // Filter menu items based on role
  const menuItems = [
    { key: 'owner', to: '/owner', icon: <BarChart3 size={42} />, title: 'เจ้าของหอพัก', desc: 'แดชบอร์ดจัดการภาพรวม รายงานการเงิน และยูนิตห้องพัก' },
    { key: 'staff', to: '/staff', icon: <Briefcase size={42} />, title: 'พนักงาน', desc: 'จัดการงานแจ้งซ่อม บันทึกมิเตอร์ และงานประจำวัน' },
    { key: 'member', to: '/member', icon: <User size={42} />, title: 'ลูกบ้าน', desc: 'ชำระค่าห้อง แจ้งปัญหาการเข้าพัก และรับข่าวสาร' },
    { key: 'dev', to: '/dev', icon: <Terminal size={42} />, title: 'Developer Console', desc: 'เข้าสู่พอร์ทัลควบคุมระบบ และตรวจสอบ Log ทั้งหมด' }
  ].filter(item => item.key === user.role)

  return (
    <>
      <AnimatePresence>{loading && <LoadingCutscene onComplete={handleDropletGone} />}</AnimatePresence>

      <motion.div
        initial={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
        animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
        transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] }}
        style={{ minHeight: '100vh', display: revealed ? 'block' : 'none' }}
      >
        <div className="portal-page" style={{ 
            minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
            background: '#f8fafc', padding: '24px', position: 'relative', overflow: 'hidden'
        }}>
            {/* Logout Button */}
            <Button 
                type="text" 
                danger 
                icon={<LogOut size={18} />} 
                onClick={onLogout}
                style={{ position: 'absolute', top: 32, right: 32, zIndex: 10, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}
            >
                ออกจากระบบ
            </Button>

            <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(37,99,236,0.12) 0%, transparent 70%)', filter: 'blur(80px)' }} />
            <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '50%', height: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)', filter: 'blur(100px)' }} />

            <header style={{ textAlign: 'center', marginBottom: 64, zIndex: 1 }}>
                <motion.div 
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4, duration: 1 }}
                    style={{ background: '#ffffff', display: 'inline-flex', padding: 24, borderRadius: 40, marginBottom: 24, boxShadow: '0 30px 60px rgba(37,99,235,0.15)', border: '1px solid rgba(255,255,255,0.5)' }}
                >
                    <img src={horpayLogo} alt="HorPay Logo" style={{ width: 140, height: 140, objectFit: 'contain' }} />
                </motion.div>
                <Title level={1} style={{ fontSize: '4.5rem', fontWeight: 900, color: '#1e293b', marginBottom: 8, letterSpacing: '-3px' }}>HorPay</Title>
                <Paragraph type="secondary" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#64748b', letterSpacing: '0.25em' }}>WELCOME BACK, {user.username?.toUpperCase()}</Paragraph>
            </header>

            <Row gutter={[40, 40]} style={{ maxWidth: 1200, width: '100%', zIndex: 1, justifyContent: 'center' }}>
                {menuItems.map((item, i) => (
                    <Col xs={24} md={8} key={i}>
                        <motion.div
                            initial={{ y: 40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.6 + i * 0.15, duration: 0.9 }}
                        >
                            <Link to={item.to} style={{ textDecoration: 'none' }}>
                                <Card hoverable bordered={false} style={{ borderRadius: 32, textAlign: 'center', padding: '32px 32px', boxShadow: '0 12px 30px rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.02)' }}>
                                    <div style={{ 
                                        background: item.key === 'dev' ? 'linear-gradient(135deg, #eef2ff, #e0e7ff)' : 'linear-gradient(135deg, #eff6ff, #dbeafe)', 
                                        width: 96, height: 96, borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 32px auto', 
                                        color: item.key === 'dev' ? '#6366f1' : '#2563eb' 
                                    }}>
                                        {item.icon}
                                    </div>
                                    <Title level={3} style={{ fontWeight: 800, fontSize: '1.6rem' }}>{item.title}</Title>
                                    <Paragraph type="secondary" style={{ minHeight: 52, fontSize: '1rem', opacity: 0.8 }}>{item.desc}</Paragraph>
                                    <Button type="primary" block size="large" icon={<ArrowRight size={20} />} style={{ 
                                        marginTop: 24, height: 56, borderRadius: 18, fontWeight: 700, fontSize: '1.1rem',
                                        background: item.key === 'dev' ? '#6366f1' : '#2563eb'
                                    }}>เริ่มต้นใช้งาน</Button>
                                </Card>
                            </Link>
                        </motion.div>
                    </Col>
                ))}
            </Row>

            <footer style={{ marginTop: 100, textAlign: 'center', zIndex: 1 }}>
                <Space direction="vertical" size="small">
                    <Tag color={user.role === 'dev' ? 'purple' : 'blue'} bordered={false} style={{ padding: '10px 28px', borderRadius: 24, fontWeight: 900, fontSize: 14 }}>
                        {user.role === 'dev' ? 'HORPAY DEV CHANNEL' : 'HORPAY ENTERPRISE'}
                    </Tag>
                    <Text type="secondary" style={{ fontSize: 15, opacity: 0.5, fontWeight: 500 }}>Defining the future of property technology</Text>
                </Space>
            </footer>
        </div>
      </motion.div>
    </>
  )
}

// ── Helpers ──
const easeIn3 = (t: number) => t * t * t
const easeOut3 = (t: number) => 1 - Math.pow(1 - t, 3)
const easeInQ = (t: number) => t * t * t * t
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

export default Portal
