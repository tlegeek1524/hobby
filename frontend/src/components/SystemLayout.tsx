import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Layout, Menu, Button, Avatar, Badge, Input, Space, Drawer, Grid, Dropdown, Typography, type MenuProps } from 'antd'
import { 
  Menu as MenuIcon, ChevronLeft, 
  Bell, Search, 
  LogOut, Terminal, 
  ArrowLeft, Power, Building2, UserCircle2, Briefcase
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const { Header, Sider, Content } = Layout
const { Title, Text } = Typography
const { useBreakpoint } = Grid

interface SidebarItem {
  key: string
  label: string
  icon: React.ReactNode
}

interface SystemLayoutProps {
  children: React.ReactNode
  title: string
  user: {
    username: string
    role: string
  }
  menuItems: SidebarItem[]
  onLogout: () => void
}

const SystemLayout: React.FC<SystemLayoutProps> = ({ children, title, user, menuItems, onLogout }) => {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileDrawer, setMobileDrawer] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const screens = useBreakpoint()

  const getRoleBranding = (role: string) => {
    switch (role.toLowerCase()) {
      case 'dev': return { name: 'DEV', color: '#7e22ce', icon: <Terminal size={24} strokeWidth={2.5} /> }
      case 'owner': return { name: 'OWNER', color: '#1e40af', icon: <Building2 size={24} strokeWidth={2.5} /> }
      case 'staff': return { name: 'STAFF', color: '#0f766e', icon: <Briefcase size={24} strokeWidth={2.5} /> }
      case 'member': return { name: 'HOME', color: '#1d4ed8', icon: <UserCircle2 size={24} strokeWidth={2.5} /> }
      default: return { name: 'ERP', color: '#334155', icon: <Terminal size={24} strokeWidth={2.5} /> }
    }
  }

  const branding = getRoleBranding(user.role)
  const themeColor = branding.color

  const userActionMenu: MenuProps['items'] = [
    { key: 'portal', label: 'กลับหน้าเลือกโหมด', icon: <ArrowLeft size={18} />, onClick: () => navigate('/') },
    { type: 'divider' },
    { key: 'logout', label: 'ออกจากระบบ', icon: <LogOut size={18} />, danger: true, onClick: onLogout },
  ]

  const menuPropsItems: MenuProps['items'] = menuItems.map(item => ({
    key: item.key,
    icon: <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24 }}>{item.icon}</div>,
    label: item.label,
  }))

  const sidebarContent = (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#ffffff', overflow: 'hidden' }}>
      <div style={{ padding: '32px 0 32px 26px', display: 'flex', alignItems: 'center', gap: 14, height: 112 }}>
        <div style={{ 
            width: 48, height: 48, borderRadius: 14, background: themeColor,
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', flexShrink: 0,
            boxShadow: `0 4px 16px ${themeColor}44`,
        }}>
           {branding.icon}
        </div>
        {!collapsed && (
          <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, delay: 0.15 }} style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
               <Title level={4} style={{ margin: 0, fontWeight: 900, fontSize: 22 }}>
                  HORPAY<span style={{ color: themeColor }}>.{branding.name}</span>
               </Title>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      <div style={{ flex: 1, padding: '12px 16px', marginTop: 12 }}>
        <style>{`
            .ant-menu-item { font-size: 16px !important; font-weight: 600 !important; height: 54px !important; border-radius: 12px !important; margin-bottom: 4px !important; }
            .ant-menu-item-selected { background: ${themeColor}11 !important; color: ${themeColor} !important; }
        `}</style>
        <Menu
          mode="inline" selectedKeys={[location.pathname]} inlineCollapsed={collapsed}
          items={menuPropsItems}
          onClick={({ key }) => { navigate(key); setMobileDrawer(false); }}
          style={{ borderRight: 'none', background: 'transparent' }}
        />
      </div>

      <div style={{ padding: collapsed ? '24px 0' : '24px', borderTop: '1px solid #f1f5f9', textAlign: 'center' }}>
         <AnimatePresence mode="wait">
            {!collapsed && (
                <motion.div key="logout-expanded" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
                    <Button type="primary" danger block size="large" icon={<LogOut size={20} />} onClick={onLogout} style={{ borderRadius: 14, height: 54, fontWeight: 800, fontSize: 16, background: '#ef4444', border: 'none' }}>
                        ออกจากระบบ
                    </Button>
                </motion.div>
            )}
            {collapsed && (
                <motion.div key="logout-collapsed" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <Button type="text" danger icon={<Power size={28} />} onClick={onLogout} style={{ width: 48, height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }} />
                </motion.div>
            )}
         </AnimatePresence>
      </div>
    </div>
  )

  return (
    <Layout style={{ minHeight: '100vh', background: '#f8fafc' }}>
      {screens.lg && (
        <Sider trigger={null} collapsible collapsed={collapsed} width={300} collapsedWidth={100} theme="light" style={{ borderRight: '1px solid #e2e8f0', position: 'fixed', left: 0, top: 0, bottom: 0, zIndex: 1001 }}>
          {sidebarContent}
        </Sider>
      )}

      <Drawer 
        placement="left" 
        onClose={() => setMobileDrawer(false)} 
        open={mobileDrawer} 
        width={300} 
        styles={{ body: { padding: 0 } }} 
        closable={false}
      >
        {sidebarContent}
      </Drawer>

      <Layout style={{ marginLeft: screens.lg ? (collapsed ? 100 : 300) : 0, transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', minHeight: '100vh' }}>
        <Header style={{ padding: screens.md ? '0 40px' : '0 24px', background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 1000, height: 80, borderBottom: '1px solid #e2e8f0' }}>
          <Space align="center" size={16}>
            <Button type="text" icon={collapsed ? <MenuIcon size={24} /> : <ChevronLeft size={24} />} onClick={() => !screens.lg ? setMobileDrawer(true) : setCollapsed(!collapsed)} style={{ width: 48, height: 48, borderRadius: 14, background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />
            <Title level={3} style={{ margin: 0, fontWeight: 900, fontSize: 24 }}>{title}</Title>
          </Space>

          <Space align="center" size={24}>
            {screens.md && (
              <Input prefix={<Search size={18} style={{ color: '#94a3b8' }} />} placeholder="ค้นหา..." variant="borderless" style={{ width: 220, background: '#f8fafc', borderRadius: 12, height: 44, fontSize: 16 }} />
            )}
            <Badge count={3} size="small">
               <div style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 12, background: '#f8fafc' }}>
                  <Bell size={22} color="#64748b" />
               </div>
            </Badge>
            <Dropdown menu={userActionMenu} placement="bottomRight" arrow>
               <div style={{ display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', background: '#f8fafc', padding: '6px 16px', borderRadius: 14 }}>
                  <Avatar size={36} style={{ background: themeColor, fontWeight: 700 }}>{user.username[0].toUpperCase()}</Avatar>
                  {!screens.xs && <Text strong style={{ fontSize: 16 }}>{user.username}</Text>}
               </div>
            </Dropdown>
          </Space>
        </Header>

        <Content style={{ padding: screens.md ? '40px' : '20px', maxWidth: 1400, margin: '0 auto', width: '100%' }}>
            <AnimatePresence mode="wait">
                <motion.div 
                    key={location.pathname} 
                    initial={{ opacity: 0, y: 10 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    exit={{ opacity: 0, y: -10 }} 
                    transition={{ duration: 0.35 }}
                >
                    {children}
                </motion.div>
            </AnimatePresence>
        </Content>
      </Layout>
    </Layout>
  )
}

export default SystemLayout
