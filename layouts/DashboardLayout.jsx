import { useState } from 'react'
import Sidebar from '../components/Sidebar'

export default function DashboardLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className={`dashboard-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((current) => !current)}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <main className="dashboard-main">
        {typeof children === 'function'
          ? children({ onMenu: () => setMobileOpen(true) })
          : children}
      </main>
    </div>
  )
}
