import React from 'react';
import { HiOutlineViewGrid, HiOutlineUsers, HiOutlineAcademicCap, HiOutlineClock, HiOutlineCreditCard, HiOutlineChartBar, HiOutlineSparkles, HiOutlineDocumentReport, HiOutlineCog, HiOutlineBell } from 'react-icons/hi';

const Stat = ({ label, value, sub, subColor = '#4ADE80' }) => (
  <div style={{ padding: '10px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)' }}>
    <p style={{ fontSize: 9, color: '#64748B', marginBottom: 2, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</p>
    <p style={{ fontSize: 15, fontWeight: 800, color: '#fff', fontFamily: 'Space Grotesk, sans-serif' }}>{value}</p>
    <p style={{ fontSize: 9, color: subColor, marginTop: 2, fontWeight: 600 }}>{sub}</p>
  </div>
);

const NavItem = ({ icon: Icon, label, active }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '7px 8px', borderRadius: 7, background: active ? 'rgba(108,99,255,0.2)' : 'transparent', color: active ? '#A78BFA' : '#64748B', fontSize: 11, fontWeight: active ? 700 : 500, cursor: 'pointer' }}>
    <Icon size={12} /><span>{label}</span>
  </div>
);

export default function DashboardMockup() {
  return (
    <div style={{ background: '#0A1120', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(108,99,255,0.15)', fontFamily: 'Inter, sans-serif' }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.07)', background: '#070E1C' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: 'linear-gradient(135deg,#6C63FF,#4DA8FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>⚡</div>
          <span style={{ fontSize: 12, fontWeight: 800, color: '#fff', fontFamily: 'Space Grotesk' }}>GymFlow</span>
          <span style={{ fontSize: 10, color: '#64748B' }}>/ Overview</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 9, color: '#94A3B8', background: 'rgba(255,255,255,0.05)', padding: '3px 8px', borderRadius: 5, border: '1px solid rgba(255,255,255,0.08)' }}>May 20 – May 26, 2024</span>
          <div style={{ position: 'relative' }}><HiOutlineBell size={14} color="#64748B" /><span style={{ position: 'absolute', top: -2, right: -2, width: 6, height: 6, borderRadius: '50%', background: '#EF4444' }} /></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '110px 1fr', minHeight: 380 }}>
        {/* Sidebar */}
        <div style={{ padding: '10px 8px', borderRight: '1px solid rgba(255,255,255,0.06)', background: '#070E1C', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <NavItem icon={HiOutlineViewGrid} label="Overview" active />
          <NavItem icon={HiOutlineUsers} label="Members" />
          <NavItem icon={HiOutlineAcademicCap} label="Trainers" />
          <NavItem icon={HiOutlineClock} label="Attendance" />
          <NavItem icon={HiOutlineCreditCard} label="Billing" />
          <NavItem icon={HiOutlineChartBar} label="Analytics" />
          <NavItem icon={HiOutlineSparkles} label="AI Insights" />
          <NavItem icon={HiOutlineDocumentReport} label="Reports" />
          <NavItem icon={HiOutlineCog} label="Settings" />
          <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg,#6C63FF,#A78BFA)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800, color: '#fff' }}>DB</div>
            <div><p style={{ fontSize: 9, fontWeight: 700, color: '#fff' }}>Daniel B.</p><p style={{ fontSize: 8, color: '#475569' }}>Owner</p></div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* 4 stat cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
            <Stat label="Monthly Revenue" value="$48,650" sub="↑ 8.7% vs last month" />
            <Stat label="Active Members" value="1,284" sub="↑ 12.4% vs last month" />
            <Stat label="Check-ins Today" value="347" sub="Peak: 6PM – 8PM" subColor="#94A3B8" />
            <Stat label="Retention Rate" value="94.2%" sub="↑ 3.6% vs last month" />
          </div>

          {/* Charts row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 8 }}>
            {/* Revenue chart */}
            <div style={{ padding: 10, background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>Revenue Overview</span>
                <span style={{ fontSize: 9, color: '#64748B', background: 'rgba(255,255,255,0.04)', padding: '2px 6px', borderRadius: 4 }}>This Month ▾</span>
              </div>
              <svg viewBox="0 0 200 60" style={{ width: '100%', height: 70 }}>
                <defs>
                  <linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6C63FF" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#6C63FF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,52 Q40,38 80,44 T160,22 T200,12" fill="url(#lg1)" stroke="none" />
                <path d="M0,52 Q40,38 80,44 T160,22 T200,12" fill="none" stroke="#6C63FF" strokeWidth="1.8" />
                <circle cx="160" cy="22" r="3" fill="#A78BFA" />
                <rect x="130" y="8" width="36" height="14" rx="3" fill="#1E1B4B" stroke="#6C63FF" strokeWidth="0.5" />
                <text x="148" y="17" textAnchor="middle" fontSize="6" fill="#A78BFA" fontWeight="700">$7,610</text>
              </svg>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
                {['May 20','May 21','May 22','May 23','May 24','May 25','May 26'].map(d => (
                  <span key={d} style={{ fontSize: 7, color: '#475569' }}>{d.split(' ')[1]}</span>
                ))}
              </div>
            </div>

            {/* Member Activity donut */}
            <div style={{ padding: 10, background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>Member Activity</span>
                <span style={{ fontSize: 9, color: '#64748B' }}>This Month ▾</span>
              </div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10 }}>
                <svg viewBox="0 0 60 60" style={{ width: 56, height: 56, flexShrink: 0 }}>
                  <circle cx="30" cy="30" r="22" fill="none" stroke="#1E293B" strokeWidth="8" />
                  <circle cx="30" cy="30" r="22" fill="none" stroke="#6C63FF" strokeWidth="8" strokeDasharray="118 20" strokeDashoffset="-10" />
                  <circle cx="30" cy="30" r="22" fill="none" stroke="#4DA8FF" strokeWidth="8" strokeDasharray="10 128" strokeDashoffset="-128" />
                  <circle cx="30" cy="30" r="22" fill="none" stroke="#EF4444" strokeWidth="8" strokeDasharray="6 132" strokeDashoffset="-138" />
                  <text x="30" y="28" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">1,284</text>
                  <text x="30" y="36" textAnchor="middle" fontSize="6" fill="#64748B">Total</text>
                </svg>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {[['Active','87%','#6C63FF'],['Inactive','8%','#4DA8FF'],['At Risk','5%','#EF4444']].map(([l,v,c]) => (
                    <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: c, flexShrink: 0 }} />
                      <span style={{ fontSize: 9, color: '#94A3B8' }}>{l}</span>
                      <span style={{ fontSize: 9, fontWeight: 700, color: '#fff', marginLeft: 'auto' }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom: Check-ins + AI Radar */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div style={{ padding: 10, background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)' }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Recent Check-ins</p>
              {[['Emma Davis','Today, 6:45 PM'],['James Wilson','Today, 6:42 PM'],['Olivia Martinez','Today, 6:41 PM']].map(([n,t]) => (
                <div key={n} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'linear-gradient(135deg,#6C63FF,#4DA8FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 7, fontWeight: 700, color: '#fff' }}>{n[0]}</div>
                    <div><p style={{ fontSize: 9, fontWeight: 600, color: '#E2E8F0' }}>{n}</p><p style={{ fontSize: 8, color: '#64748B' }}>Check-in</p></div>
                  </div>
                  <span style={{ fontSize: 8, color: '#475569' }}>{t}</span>
                </div>
              ))}
            </div>
            <div style={{ padding: 10, background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.06)' }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: '#fff', marginBottom: 6 }}>AI Retention Radar</p>
              {[['High Risk','12 Members','#EF4444','Needs attention'],['At Risk','28 Members','#F59E0B','Monitor closely'],['Good Standing','1,244 Members','#4ADE80','All good']].map(([l,c,col,s]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 6px', borderRadius: 6, marginBottom: 4, background: `${col}14`, border: `1px solid ${col}30` }}>
                  <div><p style={{ fontSize: 9, fontWeight: 700, color: col }}>{l}</p><p style={{ fontSize: 8, color: '#64748B' }}>{c}</p></div>
                  <span style={{ fontSize: 8, color: '#94A3B8' }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
