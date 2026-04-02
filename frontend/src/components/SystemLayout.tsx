import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Layout, Menu, Button, theme, Avatar, Badge, Input, Space, Divider, Drawer, Grid } from 'antd'
import { 
  Menu as MenuIcon, ChevronLeft, 
  Bell, User, Search, 
  LogOut, Home 
} from 'lucide-react'

const { Header, Sider, Content } = Layout
const { useBreakpoint } = Grid

interface MenuItem {
  key: string;
  label: string;
  icon: React.ReactNode;
}

interface SystemLayoutProps {
  children: React.ReactNode;
  title: string;
  role: string;
  icon: React.ElementType;
  color: string;
  menuItems: MenuItem[];
  onLogout: () => void;
}

const SystemLayout: React.FC<SystemLayoutProps> = ({ children, title, role, icon: Icon, color, menuItems, onLogout }) => {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileDrawer, setMobileDrawer] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const screens = useBreakpoint()

  const savedUser = JSON.parse(localStorage.getItem('horpay_user') || '{"username":"Guest"}')
  const username = savedUser.username
  
  const {
    token: { borderRadiusLG },
  } = theme.useToken()

  const sidebarContent = (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', paddingBottom: 24 }}>
      <div style={{ padding: '24px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ 
            background: `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`, 
            padding: 10, 
            borderRadius: 12, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            color: 'white',
            boxShadow: `0 4px 12px ${color}33`
        }}>
           <Icon size={22} />
        </div>
        {(!collapsed || mobileDrawer) && (
            <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <span style={{ fontWeight: 800, fontSize: 18, whiteSpace: 'nowrap', color: '#1e293b', letterSpacing: '-0.5px' }}>{title}</span>
                <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase' }}>HorPay System</span>
            </div>
        )}
      </div>
      
      <Menu
        theme="light"
        mode="inline"
        selectedKeys={[location.pathname]}
        style={{ borderRight: 0, padding: '0 12px' }}
        items={[
          {
            key: '/',
            icon: <Home size={18} />,
            label: 'Portal Home',
            style: { borderRadius: 10, marginBottom: 8 },
            onClick: () => navigate('/')
          },
          { type: 'divider', style: { margin: '16px 12px' } },
          ...menuItems.map(item => ({
            key: item.key,
            icon: <span style={{ fontSize: 18 }}>{item.icon}</span>,
            label: <span style={{ fontWeight: 500 }}>{item.label}</span>,
            style: { borderRadius: 10, marginBottom: 4 },
            onClick: () => {
                navigate(item.key)
                setMobileDrawer(false)
            }
          }))
        ]}
      />

      <div style={{ marginTop: 'auto', padding: '0 20px' }}>
         <Divider style={{ margin: '16px 0' }} />
         <Button 
            type="text" 
            danger 
            block 
            icon={<LogOut size={18} />} 
            onClick={onLogout}
            style={{ 
                height: 48, 
                display: 'flex', 
                alignItems: 'center', 
                gap: 12, 
                borderRadius: 10,
                fontWeight: 600
            }}
         >
            {(!collapsed || mobileDrawer) && 'ออกจากระบบ'}
         </Button>
      </div>
    </div>
  )

  return (
    <Layout style={{ minHeight: '100vh', background: '#f8fafc', position: 'relative', overflow: 'hidden' }}>
      {/* Background Texture Decor */}
      <div style={{ 
          position: 'absolute', 
          top: -200, 
          right: -200, 
          width: 800, 
          height: 800, 
          background: 'radial-gradient(circle, rgba(37,99,235,0.05) 0%, rgba(255,255,255,0) 70%)',
          zIndex: 0,
          pointerEvents: 'none'
      }} />

      {/* Desktop Sider */}
      {screens.lg && (
        <Sider 
          trigger={null} 
          collapsible 
          collapsed={collapsed} 
          width={280}
          collapsedWidth={90}
          style={{ 
              background: 'rgba(255, 255, 255, 0.9)', 
              backdropFilter: 'blur(10px)',
              boxShadow: '4px 0 24px rgba(0,0,0,0.02)',
              position: 'sticky',
              top: 0,
              height: '100vh',
              zIndex: 10,
              borderRight: '1px solid rgba(0,0,0,0.05)'
          }}
        >
          {sidebarContent}
        </Sider>
      )}

      {/* Mobile Drawer */}
      <Drawer
        placement="left"
        onClose={() => setMobileDrawer(false)}
        open={mobileDrawer}
        width={280}
        styles={{ body: { padding: 0 } }}
        closable={false}
      >
        {sidebarContent}
      </Drawer>

      <Layout style={{ background: 'transparent', zIndex: 1 }}>
        <Header style={{ 
            padding: screens.md ? '0 32px' : '0 16px', 
            background: 'rgba(255, 255, 255, 0.7)', 
            backdropFilter: 'blur(16px)',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            height: 72,
            borderBottom: '1px solid rgba(0,0,0,0.05)'
        }}>
          <Space size="large">
            <Button
                type="text"
                icon={collapsed ? <MenuIcon size={20} /> : <ChevronLeft size={20} />}
                onClick={() => !screens.lg ? setMobileDrawer(true) : setCollapsed(!collapsed)}
                style={{ 
                    fontSize: '18px', 
                    width: 44, 
                    height: 44, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    borderRadius: 10,
                    background: '#f1f5f9'
                }}
            />
            {screens.md && (
                <Input 
                    prefix={<Search size={18} style={{ color: '#94a3b8' }} />} 
                    placeholder="Search anything..." 
                    variant="borderless"
                    style={{ 
                        width: 300, 
                        background: '#f1f5f9', 
                        borderRadius: 12, 
                        padding: '8px 16px',
                        fontSize: 14
                    }}
                />
            )}
          </Space>

          <Space size={screens.md ? "large" : "middle"}>
            <Badge count={3} size="small" color={color}>
               <div style={{ padding: 10, borderRadius: 10, cursor: 'pointer', display: 'flex', background: '#f1f5f9' }}>
                  <Bell size={20} style={{ color: '#64748b' }} />
               </div>
            </Badge>
            
            <HeaderDivider />

            <Space style={{ cursor: 'pointer' }} size={screens.md ? 12 : 4}>
               {screens.md && (
                   <div style={{ textAlign: 'right' }}>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 700, lineHeight: 1.2, color: '#1e293b' }}>{username.toUpperCase()}</p>
                      <p style={{ margin: 0, fontSize: 11, color: '#64748b', fontWeight: 500 }}>{role.toUpperCase()}</p>
                   </div>
               )}
               <Avatar 
                shape="circle" 
                size={screens.md ? 44 : 36}
                icon={<User size={20} />} 
                style={{ 
                    background: color, 
                    boxShadow: `0 4px 12px ${color}44`,
                    border: '2px solid white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }} 
               />
            </Space>
          </Space>
        </Header>

        <Content
          style={{
            margin: screens.md ? '32px' : '16px',
            minHeight: 280,
            borderRadius: borderRadiusLG,
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}

const HeaderDivider = () => (
    <div style={{ width: 1, height: 24, background: '#e2e8f0', margin: '0 8px' }} />
)

export default SystemLayout
