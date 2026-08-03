import { useApp } from '../../context/AppContext';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { motion } from 'framer-motion';

const DashboardLayout = ({ children, title, breadcrumb }) => {
  const { sidebarCollapsed } = useApp();
  const sidebarWidth = sidebarCollapsed ? 72 : 256;

  return (
    <div
      style={{ display: 'flex', minHeight: '100vh', background: '#0F172A' }}
    >
      {/* ── Sidebar: fixed, never shrinks ────────────────────────────── */}
      <Sidebar />

      {/* ── Main area: grows, clips overflow so tables scroll internally */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
          marginLeft: sidebarWidth,
          transition: 'margin-left 0.3s cubic-bezier(0.4,0,0.2,1)',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
        }}
      >
        {/* Top bar */}
        <Topbar title={title} breadcrumb={breadcrumb} />

        {/* Page content */}
        <main style={{ flex: 1, paddingTop: 64, minWidth: 0, overflowX: 'hidden' }}>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            style={{ padding: '32px 24px', maxWidth: 1600, width: '100%' }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
