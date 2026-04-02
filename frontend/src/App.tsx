import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ConfigProvider, App as AntdApp, theme } from 'antd'
import { 
  BarChart3, Users, Settings, CreditCard, Zap, MessageSquare, 
  Briefcase, User as UserIcon, ClipboardList, UserPlus, 
  Terminal, ShieldCheck, Database
} from 'lucide-react'
import './index.css'

// Layout
import SystemLayout from './components/SystemLayout'

// Portal
import Portal from './pages/portal/Portal'

// Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard'
import Tenants from './pages/owner/Tenants'
import Finance from './pages/owner/Finance'

// Staff Pages
import StaffDashboard from './pages/staff/StaffDashboard'
import Meters from './pages/staff/Meters'

// Member Pages
import MemberDashboard from './pages/member/MemberDashboard'
import MemberBilling from './pages/member/MemberBilling'
import MemberRepairs from './pages/member/MemberRepairs'

// Dev Pages
import DevDashboard from './pages/dev/DevDashboard'

// Shared Pages
import RegisterTenant from './pages/shared/RegisterTenant'
import Placeholder from './pages/shared/Placeholder'
import Login from './pages/shared/Login'

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('horpay_user')
    return saved ? JSON.parse(saved) : null
  })

  const handleLogout = () => {
    localStorage.removeItem('horpay_user')
    setUser(null)
  }

  const ownerMenu = [
    { key: '/owner', label: 'แดชบอร์ดหลัก', icon: <BarChart3 size={18} /> },
    { key: '/owner/register-tenant', label: 'ลงทะเบียนผู้เช่า', icon: <UserPlus size={18} /> },
    { key: '/owner/tenants', label: 'ฐานข้อมูลลูกบ้าน', icon: <Users size={18} /> },
    { key: '/owner/finance', label: 'สถิติการเงิน', icon: <CreditCard size={18} /> },
    { key: '/owner/settings', label: 'ตั้งค่าระบบ', icon: <Settings size={18} /> },
  ]

  const staffMenu = [
    { key: '/staff', label: 'ตารางงานวันนี้', icon: <Briefcase size={18} /> },
    { key: '/staff/register-tenant', label: 'ลงทะเบียนผู้เช่า', icon: <UserPlus size={18} /> },
    { key: '/staff/meters', label: 'จดบันทึกมิเตอร์', icon: <Zap size={18} /> },
    { key: '/staff/alerts', label: 'แจ้งเตือนพนักงาน', icon: <MessageSquare size={18} /> },
  ]

  const memberMenu = [
    { key: '/member', label: 'แดชบอร์ดลูกบ้าน', icon: <UserIcon size={18} /> },
    { key: '/member/payment', label: 'ชำระค่าห้องพัก', icon: <CreditCard size={18} /> },
    { key: '/member/repairs', label: 'แจ้งความประสงค์/ซ่อม', icon: <ClipboardList size={18} /> },
  ]

  const devMenu = [
    { key: '/dev', label: 'Dev Console', icon: <Terminal size={18} /> },
    { key: '/owner', label: 'Owner View', icon: <BarChart3 size={18} /> },
    { key: '/staff', label: 'Staff View', icon: <Briefcase size={18} /> },
    { key: '/member', label: 'Member View', icon: <UserIcon size={18} /> },
    { key: '/dev/database', label: 'DB Explorer', icon: <Database size={18} /> },
    { key: '/dev/logs', label: 'System Logs', icon: <ShieldCheck size={18} /> },
  ]

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#2563eb',
          borderRadius: 12,
          fontFamily: 'Inter, Anuphan, sans-serif',
        },
        algorithm: theme.defaultAlgorithm,
      }}
    >
      <AntdApp>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLogin={(u: any) => setUser(u)} />} />
          <Route path="/" element={!user ? <Navigate to="/login" /> : <Portal onLogout={handleLogout} />} />
          
          {/* OWNER ROUTES */}
          <Route path="/owner" element={<SystemLayout title="Management" icon={BarChart3} color="#2563eb" menuItems={ownerMenu} role="owner" onLogout={handleLogout}><OwnerDashboard /></SystemLayout>} />
          <Route path="/owner/register-tenant" element={<SystemLayout title="Management" icon={BarChart3} color="#2563eb" menuItems={ownerMenu} role="owner" onLogout={handleLogout}><RegisterTenant /></SystemLayout>} />
          <Route path="/owner/tenants" element={<SystemLayout title="Management" icon={BarChart3} color="#2563eb" menuItems={ownerMenu} role="owner" onLogout={handleLogout}><Tenants /></SystemLayout>} />
          <Route path="/owner/finance" element={<SystemLayout title="Management" icon={BarChart3} color="#2563eb" menuItems={ownerMenu} role="owner" onLogout={handleLogout}><Finance /></SystemLayout>} />
          <Route path="/owner/settings" element={<SystemLayout title="Management" icon={BarChart3} color="#2563eb" menuItems={ownerMenu} role="owner" onLogout={handleLogout}><Placeholder title="ตั้งค่าระบบ" icon={Settings} color="#2563eb" /></SystemLayout>} />

          {/* STAFF ROUTES */}
          <Route path="/staff" element={<SystemLayout title="Staff Portal" icon={Briefcase} color="#2563eb" menuItems={staffMenu} role="staff" onLogout={handleLogout}><StaffDashboard /></SystemLayout>} />
          <Route path="/staff/register-tenant" element={<SystemLayout title="Staff Portal" icon={Briefcase} color="#2563eb" menuItems={staffMenu} role="staff" onLogout={handleLogout}><RegisterTenant /></SystemLayout>} />
          <Route path="/staff/meters" element={<SystemLayout title="Staff Portal" icon={Briefcase} color="#2563eb" menuItems={staffMenu} role="staff" onLogout={handleLogout}><Meters /></SystemLayout>} />
          <Route path="/staff/alerts" element={<SystemLayout title="Staff Portal" icon={Briefcase} color="#2563eb" menuItems={staffMenu} role="staff" onLogout={handleLogout}><Placeholder title="การแจ้งเตือน" icon={MessageSquare} color="#2563eb" /></SystemLayout>} />

          {/* MEMBER ROUTES */}
          <Route path="/member" element={<SystemLayout title="Resident Space" icon={UserIcon} color="#2563eb" menuItems={memberMenu} role="member" onLogout={handleLogout}><MemberDashboard /></SystemLayout>} />
          <Route path="/member/payment" element={<SystemLayout title="Resident Space" icon={UserIcon} color="#2563eb" menuItems={memberMenu} role="member" onLogout={handleLogout}><MemberBilling /></SystemLayout>} />
          <Route path="/member/repairs" element={<SystemLayout title="Resident Space" icon={UserIcon} color="#2563eb" menuItems={memberMenu} role="member" onLogout={handleLogout}><MemberRepairs /></SystemLayout>} />

          {/* DEV ROUTES */}
          <Route path="/dev" element={<SystemLayout title="Dev Console" icon={Terminal} color="#6366f1" menuItems={devMenu} role="dev" onLogout={handleLogout}><DevDashboard /></SystemLayout>} />
          <Route path="/dev/database" element={<SystemLayout title="Dev Console" icon={Terminal} color="#6366f1" menuItems={devMenu} role="dev" onLogout={handleLogout}><Placeholder title="DB Explorer" icon={Database} color="#6366f1" /></SystemLayout>} />
          <Route path="/dev/logs" element={<SystemLayout title="Dev Console" icon={Terminal} color="#6366f1" menuItems={devMenu} role="dev" onLogout={handleLogout}><Placeholder title="System Logs" icon={ShieldCheck} color="#6366f1" /></SystemLayout>} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </AntdApp>
    </ConfigProvider>
  )
}

export default App
