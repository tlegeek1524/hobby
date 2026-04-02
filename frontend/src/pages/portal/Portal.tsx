import React, { useEffect, useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, Row, Col, Typography, Avatar, Divider, Grid } from 'antd'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Briefcase, User, ArrowRight, LogOut, Terminal, ShieldCheck
} from 'lucide-react'

// ── IMPORT LOGO ──
import horpayLogo from '../../assets/image.png'

const { Title, Paragraph, Text } = Typography
const { useBreakpoint } = Grid

interface User { username: string; role: any }

interface PortalProps {
  onLogout: () => void;
  onLogin: (u: User) => void; // Add this to tell App.tsx we selected a role
}

/** ─── LOADING CUTSCENE ─── */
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

  const paint = useCallback(function paintFn() {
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
      ctx.fillStyle = "#1e40af"; ctx.fillRect(0, 0, W, H); spinRef.current.a1 += 0.05
      drawSpinner(CX, CY - 40, 70, spinRef.current.a1, 1); drawRealLogo(CX, CY - 40, 90, 1)
      ctx.save(); ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff'; ctx.font = '900 48px "Inter", "Prompt", sans-serif'; ctx.fillText("HorPay", CX, CY + 80)
      ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = '800 12px "Inter", sans-serif'; 
      (ctx as any).letterSpacing = '0.3em'
      ctx.fillText("PREPARING YOUR SPACE", CX, CY + 108); ctx.restore()
      if (elapsed > 1.8) { phaseRef.current = 'shrink'; t0Ref.current = null }
    } else if (phaseRef.current === 'shrink') {
      const p = clamp((now - t0Ref.current!) / 700, 0, 1); const r = lerp(MAX_R, 14, easeIn3(p))
      ctx.save(); ctx.beginPath(); ctx.arc(CX, CY, r, 0, Math.PI * 2); ctx.fillStyle = "#1e40af"; ctx.fill(); ctx.restore()
      if (p >= 1) { phaseRef.current = 'stretch'; t0Ref.current = null }
    } else if (phaseRef.current === 'stretch') {
      const p = clamp((now - t0Ref.current!) / 180, 0, 1); const e = easeOut3(p)
      ctx.save(); ctx.translate(CX, CY); ctx.fillStyle = "#1e40af"
      ctx.beginPath(); ctx.ellipse(0, 0, 14 * lerp(1, 1.8, e), 14 * lerp(1, 0.7, e), 0, 0, Math.PI * 2); ctx.fill(); ctx.restore()
      if (p >= 1) { phaseRef.current = 'fall'; t0Ref.current = null }
    } else if (phaseRef.current === 'fall') {
      const p = clamp((now - t0Ref.current!) / 550, 0, 1); const fallE = easeInQ(p); const dropY = lerp(CY, H + 150, fallE)
      const sp = easeOut3(clamp(p * 1.5, 0, 1)); const sx = lerp(1.8, 0.7, sp); const sy = lerp(0.7, 2.2, sp)
      ctx.save(); ctx.translate(CX, dropY); ctx.fillStyle = "#1e40af"
      ctx.beginPath(); ctx.ellipse(0, 0, 14 * sx, 14 * sy, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore()
      if (p >= 1) { onComplete(); return }
    }
    rafRef.current = requestAnimationFrame(paintFn)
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

const Portal: React.FC<PortalProps> = ({ onLogout, onLogin }) => {
  const [loading, setLoading] = useState(() => !sessionStorage.getItem('horpay_loaded'))
  const [revealed, setRevealed] = useState(() => !!sessionStorage.getItem('horpay_loaded'))
  const screens = useBreakpoint()

  const user = JSON.parse(localStorage.getItem('horpay_user') || '{"role": "none", "username": "guest"}')

  const handleDropletGone = useCallback(() => {
    sessionStorage.setItem('horpay_loaded', 'true'); setLoading(false)
    setTimeout(() => setRevealed(true), 100)
  }, [])

  const menuItems = [
    { key: 'owner', to: '/owner', icon: <ShieldCheck size={36} />, title: 'เจ้าของหอพัก', desc: 'บริหารจัดการภาพรวม การเงิน และพนักงาน', color: '#1e40af' },
    { key: 'staff', to: '/staff', icon: <Briefcase size={36} />, title: 'เจ้าหน้าที่', desc: 'จัดการงานแจ้งซ่อม บันทึกมิเตอร์ และงานประจำวัน', color: '#0f766e' },
    { key: 'member', to: '/member', icon: <User size={36} />, title: 'ลูกบ้านพอร์ทัล', desc: 'จ่ายค่าเช่า แจ้งปัญหา และรับข่าวสารหอพัก', color: '#1d4ed8' },
    { key: 'dev', to: '/dev', icon: <Terminal size={36} />, title: 'นักพัฒนา (Dev)', desc: 'ควบคุมระบบหลังบ้าน ตรวจสอบสถานะเซิร์ฟเวอร์', color: '#7e22ce' }
  ]

  // Filter items based on role, but if 'none', show all for selection
  const filteredItems = user.role === 'none' ? menuItems : menuItems.filter(item => user.role === 'dev' ? true : item.key === user.role)

  return (
    <>
      <AnimatePresence>{loading && <LoadingCutscene onComplete={handleDropletGone} />}</AnimatePresence>

      <motion.div
        initial={revealed ? { opacity: 1 } : { opacity: 0 }}
        animate={revealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8 }}
        style={{ minHeight: '100vh', display: revealed ? 'block' : 'none', background: '#f8fafc' }}
      >
        <div style={{ 
            minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
            padding: screens.md ? '60px 40px' : '40px 16px', position: 'relative'
        }}>
            <header style={{ textAlign: 'center', marginBottom: screens.md ? 64 : 40, maxWidth: 900 }}>
                <Avatar src={horpayLogo} size={screens.md ? 72 : 60} style={{ marginBottom: 20, background: '#ffffff', padding: screens.md ? 12 : 8, border: '1px solid #e2e8f0' }} />
                <Title level={1} style={{ fontSize: screens.md ? '3.2rem' : '2.2rem', fontWeight: 900, marginBottom: 12 }}>ศูนย์รวมพอร์ทัล</Title>
                <Paragraph style={{ fontSize: screens.md ? '1.25rem' : '1.1rem', color: '#64748b' }}>
                    สวัสดี <Text strong>{user.username}</Text> เลือกพื้นที่ปฏิบัติงานของคุณ
                </Paragraph>
            </header>

            <Row gutter={[24, 24]} style={{ width: '100%', maxWidth: 1100, justifyContent: 'center' }}>
                {filteredItems.map((item, i) => (
                    <Col xs={24} md={12} key={i}>
                        <Link to={item.to} onClick={() => onLogin({ username: item.title, role: item.key as any })} style={{ textDecoration: 'none' }}>
                            <Card variant="borderless" style={{ borderRadius: 32, padding: screens.md ? '32px' : '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.03)', height: '100%', background: '#ffffff' }}>
                                <div style={{ display: 'flex', flexDirection: screens.md ? 'row' : 'column', alignItems: 'center', gap: 20, textAlign: screens.md ? 'left' : 'center' }}>
                                    <div style={{ background: `${item.color}12`, width: 72, height: 72, borderRadius: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <Title level={3} style={{ fontWeight: 800, margin: 0 }}>{item.title}</Title>
                                        <Text type="secondary">{item.desc}</Text>
                                    </div>
                                </div>
                                <div style={{ background: `${item.color}08`, padding: '16px 24px', borderRadius: 18, marginTop: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: item.color, fontWeight: 700 }}>
                                    <span>{screens.md ? 'กดยืนยันเพื่อเข้าสู่หน้านี้' : 'เริ่มใช้งาน'}</span>
                                    <ArrowRight size={20} />
                                </div>
                            </Card>
                        </Link>
                    </Col>
                ))}
            </Row>

            <div style={{ marginTop: 80, textAlign: 'center' }}>
                <Button type="text" danger icon={<LogOut size={22} />} onClick={onLogout} style={{ fontWeight: 800, fontSize: 16 }}>ออกจากระบบ</Button>
            </div>
        </div>
      </motion.div>
    </>
  )
}

const easeIn3 = (t: number) => t * t * t
const easeOut3 = (t: number) => 1 - Math.pow(1 - t, 3)
const easeInQ = (t: number) => t * t * t * t
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

export default Portal
