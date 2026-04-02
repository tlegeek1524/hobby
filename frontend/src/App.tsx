import React, { useState } from 'react'
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import { 
  BarChart3, Users,
  UserPlus, ShieldAlert, Database, Fingerprint, ScrollText,
  ShieldCheck, Home
} from 'lucide-react'

// Auth, Layout & Portal
import Login from './pages/shared/Login'
import SystemLayout from './components/SystemLayout'
import Portal from './pages/portal/Portal'

// Dev Console
import DevDashboard from './pages/dev/DevDashboard'
import DormitoryManagement from './pages/dev/DormitoryManagement'
import UserManagement from './pages/dev/UserManagement'
import AuditLogs from './pages/dev/AuditLogs'

// Owner Portal (Refactored)
import OwnerDashboard from './pages/owner/OwnerDashboard'
import OwnerAccessRights from './pages/owner/OwnerAccessRights'
import OwnerRoomManagement from './pages/owner/OwnerRoomManagement'
import OwnerRegisterTenant from './pages/owner/OwnerRegisterTenant'
import OwnerTenantManagement from './pages/owner/OwnerTenantManagement'

// Custom Types
type UserRole = 'owner' | 'staff' | 'member' | 'dev' | 'none'
interface User { username: string; role: UserRole }
interface SidebarItem { key: string; label: string; icon: React.ReactNode }

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('horpay_user')
    const parsed = saved ? JSON.parse(saved) : null
    // If and only if a user exists and HAS a role, stay logged in
    return (parsed && parsed.role && parsed.role !== 'none') ? parsed : null
  })
  
  const navigate = useNavigate()

  const handleLogin = (u: any) => {
    // Standardize user session
    const sessionUser: User = { username: u.username, role: u.role as UserRole }
    setUser(sessionUser)
    localStorage.setItem('horpay_user', JSON.stringify(sessionUser))
    navigate('/')
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('horpay_user')
    localStorage.removeItem('HORPAY_DEV_AUTH')
    sessionStorage.removeItem('horpay_loaded')
    navigate('/')
  }

  const ownerMenu: SidebarItem[] = [
    { key: '/owner', label: 'สรุปภาพรวมวันนี้', icon: <BarChart3 size={22} /> },
    { key: '/owner/access-rights', label: 'จัดการสิทธิ์เจ้าหน้าที่', icon: <ShieldCheck size={22} /> },
    { key: '/owner/rooms', label: 'จัดการห้องพักและอาคาร', icon: <Home size={22} /> },
    { key: '/owner/register-tenant', label: 'ลงทะเบียนผู้เช่าใหม่', icon: <UserPlus size={22} /> },
    { key: '/owner/tenants', label: 'ผู้เช่าและสัญญาเช่า', icon: <Users size={22} /> },
  ]

  const devMenu: SidebarItem[] = [
    { key: '/dev', label: 'System Overview', icon: <ShieldAlert size={22} /> },
    { key: '/dev/dormitories', label: 'All Dormitories', icon: <Database size={22} /> },
    { key: '/dev/users', label: 'System Identities', icon: <Fingerprint size={22} /> },
    { key: '/dev/logs', label: 'Security Audit', icon: <ScrollText size={22} /> },
  ]

  const wrapLayout = (title: string, menu: SidebarItem[], child: React.ReactNode) => {
    if (!user || user.role === 'none') return <Navigate to="/" />
    return (
      <SystemLayout user={user as any} title={title} menuItems={menu} onLogout={handleLogout}>
        {child}
      </SystemLayout>
    )
  }

  const currentRoleColor = user?.role === 'dev' ? '#7e22ce' : (user?.role === 'owner' ? '#1e40af' : '#0f766e')

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: currentRoleColor, borderRadius: 16, fontSize: 16,
          fontFamily: 'Inter, Prompt, sans-serif', colorTextBase: '#0f172a',
          colorBgBase: '#ffffff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        },
      }}
    >
      <Routes>
        {/* 🚀 First Guard: If not logged in, show LOGIN */}
        {!user ? (
            <Route path="*" element={<Login onLogin={handleLogin} />} />
        ) : (
            <>
                <Route path="/" element={<Portal onLogout={handleLogout} onLogin={handleLogin} />} />
                
                {/* Dev Routes */}
                <Route path="/dev" element={wrapLayout('System Integrity Dashboard', devMenu, <DevDashboard />)} />
                <Route path="/dev/dormitories" element={wrapLayout('Cloud Dormitory Management', devMenu, <DormitoryManagement />)} />
                <Route path="/dev/users" element={wrapLayout('System Identity Database', devMenu, <UserManagement />)} />
                <Route path="/dev/logs" element={wrapLayout('Security & Audit Logs', devMenu, <AuditLogs />)} />

                {/* Owner Routes (Refactored) */}
                <Route path="/owner" element={wrapLayout('สรุปภาพรวมหอพัก', ownerMenu, <OwnerDashboard />)} />
                <Route path="/owner/access-rights" element={wrapLayout('สิทธิ์การเข้าถึงเจ้าหน้าที่', ownerMenu, <OwnerAccessRights />)} />
                <Route path="/owner/rooms" element={wrapLayout('แผนผังห้องพักและอาคาร', ownerMenu, <OwnerRoomManagement />)} />
                <Route path="/owner/register-tenant" element={wrapLayout('ลงทะเบียนผู้เช่ารายใหม่', ownerMenu, <OwnerRegisterTenant />)} />
                <Route path="/owner/tenants" element={wrapLayout('จัดการผู้เช่าและสัญญา', ownerMenu, <OwnerTenantManagement />)} />

                <Route path="*" element={<Navigate to="/" />} />
            </>
        )}
      </Routes>
    </ConfigProvider>
  )
}

export default App
