import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  HiOutlineLightningBolt,
  HiArrowRight,
  HiOutlineChartBar,
  HiOutlineUsers,
  HiOutlineCreditCard,
  HiOutlineShieldCheck,
  HiOutlineDeviceMobile,
  HiOutlineSparkles,
  HiOutlineCheckCircle,
  HiMenu,
  HiX,
  HiStar,
  HiOutlineChevronDown,
  HiOutlineQrcode,
  HiOutlineAcademicCap,
  HiOutlineTrendingUp,
  HiOutlineClock,
  HiOutlinePlay,
  HiOutlineRefresh,
  HiOutlineCurrencyDollar,
  HiOutlineBell,
  HiOutlineCheck,
  HiOutlineLibrary,
  HiOutlineUserGroup,
  HiOutlineOfficeBuilding,
  HiOutlineViewGrid,
  HiOutlineCog,
  HiOutlineDocumentReport,
  HiOutlineAdjustments,
  HiOutlineLockClosed
} from 'react-icons/hi';

import {
  STATS,
  FEATURES,
  PRICING_PLANS,
  TESTIMONIALS,
  FAQ_ITEMS,
  REVENUE_DATA,
  MEMBERS,
  TRAINERS,
  RECENT_ACTIVITY
} from '../../utils/data';

// ==========================================
// 1. NAVBAR
// ==========================================
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'AI Engine', href: '#ai-engine' },
    { label: 'Members', href: '#members' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Billing', href: '#billing' },
    { label: 'Pricing', href: '#pricing' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-[#0B1020]/90 backdrop-blur-xl border-b border-white/[0.06] py-4 shadow-2xl'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-[1280px] mx-auto px-8 flex items-center justify-between">

        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00E5A8] to-[#00C896] flex items-center justify-center text-[#0B1020] shadow-md shadow-[#00E5A8]/25">
            <HiOutlineLightningBolt className="text-xl font-bold" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xl font-extrabold tracking-tight text-white font-sans">
              GymFlow
            </span>
            <span className="px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-widest text-[#00E5A8] bg-[#00E5A8]/10 border border-[#00E5A8]/20 rounded-md">
              PRO
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-1 text-sm font-medium text-slate-400 hover:text-white cursor-pointer transition-colors duration-150">
            <span>Resources</span>
            <HiOutlineChevronDown size={13} />
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4 flex-shrink-0">
          <Link
            to="/login"
            className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-[#00E5A8] hover:bg-[#00C896] text-[#0B1020] px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-[#00E5A8]/20 hover:shadow-[#00E5A8]/30"
          >
            <span>Start Free Trial</span>
            <HiArrowRight size={15} />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className="lg:hidden text-slate-200 p-2 rounded-lg bg-white/5 border border-white/10"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden absolute top-full left-0 w-full bg-[#0B1020]/97 backdrop-blur-2xl border-b border-white/[0.06] px-8 py-6 flex flex-col gap-4 shadow-2xl"
          >
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-300 hover:text-[#00E5A8] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 border-t border-white/[0.06] flex flex-col gap-3">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-secondary w-full py-3 text-center rounded-xl text-sm font-semibold"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full py-3 text-center rounded-xl text-sm font-bold flex items-center justify-center gap-2"
              >
                <span>Start Free Trial</span>
                <HiArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ==========================================
// 2. HERO SECTION (Split 2-Column Layout matching Image 1)
// ==========================================
const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-grid-pattern" style={{ paddingTop: '120px', paddingBottom: '100px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 text-left">
            
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00E5A8]/10 border border-[#00E5A8]/20 text-[#00E5A8] text-xs font-bold uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A8] animate-pulse" />
              <span>AI-Powered Gym Management</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-white tracking-tight leading-[1.15] mb-6">
              Run your gym. <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00E5A8] to-[#7C3AED]">Grow your business.</span>
            </h1>

            {/* Subtext */}
            <p className="text-[#94A3B8] text-lg leading-[1.75] mb-10 max-w-md">
              GymFlow is the all-in-one operating system for fitness businesses. Manage members, automate billing, track performance, and predict member retention with AI.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-[#0B1020] bg-[#00E5A8] hover:bg-[#00C896] shadow-lg shadow-[#00E5A8]/25 transition-all hover:-translate-y-0.5"
              >
                <span>Start 14-Day Free Trial</span>
                <HiArrowRight size={17} />
              </Link>
              <a
                href="#interactive-demo"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.09] hover:border-[#00E5A8]/20 transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                  <HiOutlinePlay size={11} className="translate-x-0.5" />
                </div>
                <span>Watch Live Demo</span>
              </a>
            </div>

            {/* Trust Micro-List */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#94A3B8] font-medium">
              <div className="flex items-center gap-1.5">
                <HiOutlineCheckCircle className="text-[#00E5A8] text-sm flex-shrink-0" />
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center gap-1.5">
                <HiOutlineCheckCircle className="text-[#00E5A8] text-sm flex-shrink-0" />
                <span>Cancel Anytime</span>
              </div>
              <div className="flex items-center gap-1.5">
                <HiOutlineCheckCircle className="text-[#00E5A8] text-sm flex-shrink-0" />
                <span>Setup in 2 Minutes</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: RICH DASHBOARD MOCKUP */}
          <div className="lg:col-span-7 relative z-10">
            <div className="rounded-2xl border border-white/[0.07] p-5 shadow-2xl overflow-hidden" style={{ background: '#111827' }}>
              
              {/* Top Navigation inside Mockup */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="font-extrabold text-sm text-white flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-md bg-[#00E5A8] flex items-center justify-center text-white text-[10px]">⚡</span>
                    GymFlow
                  </span>
                  <span className="text-slate-600">/</span>
                  <span className="font-bold text-white text-xs">Overview</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300">
                    May 20 - May 26, 2024 ▾
                  </span>
                  <div className="relative p-1.5 rounded-lg bg-white/5 text-slate-300">
                    <HiOutlineBell size={14} />
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#00E5A8]" />
                  </div>
                </div>
              </div>

              {/* Main Content inside Mockup */}
              <div className="grid grid-cols-12 gap-3">
                
                {/* Mini Left Sidebar */}
                <div className="col-span-3 space-y-1 pr-3 border-r border-white/[0.05] text-[11px]">
                  <div className="p-2 rounded-lg bg-[#00E5A8]/10 text-[#00E5A8] font-bold flex items-center gap-2">
                    <HiOutlineViewGrid size={13} />
                    <span>Overview</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                    <HiOutlineUsers size={13} />
                    <span>Members</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                    <HiOutlineAcademicCap size={13} />
                    <span>Trainers</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                    <HiOutlineClock size={13} />
                    <span>Attendance</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                    <HiOutlineCreditCard size={13} />
                    <span>Billing</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                    <HiOutlineChartBar size={13} />
                    <span>Analytics</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                    <HiOutlineSparkles size={13} />
                    <span>AI Insights</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                    <HiOutlineDocumentReport size={13} />
                    <span>Reports</span>
                  </div>
                  <div className="p-2 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                    <HiOutlineCog size={13} />
                    <span>Settings</span>
                  </div>

                  <div className="pt-6 mt-4 border-t border-white/5 flex items-center gap-2 px-1">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#00E5A8] to-[#00C896] flex items-center justify-center text-[10px] text-white font-bold">
                      DB
                    </div>
                    <div className="truncate">
                      <p className="text-[10px] font-bold text-white truncate">Daniel Brown</p>
                      <p className="text-[9px] text-slate-500">Owner</p>
                    </div>
                  </div>
                </div>

                {/* Dashboard Center View */}
                <div className="col-span-9 space-y-3">
                  
                  {/* 4 Stat Cards Row */}
                  <div className="grid grid-cols-4 gap-2">
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[9px] text-slate-400">Monthly Revenue</p>
                      <p className="text-sm font-extrabold text-white mt-0.5">$48,650</p>
                      <p className="text-[9px] text-emerald-400 font-medium mt-0.5">+8.7% vs last month</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[9px] text-slate-400">Active Members</p>
                      <p className="text-sm font-extrabold text-white mt-0.5">1,284</p>
                      <p className="text-[9px] text-emerald-400 font-medium mt-0.5">+12.4% vs last month</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[9px] text-slate-400">Check-ins Today</p>
                      <p className="text-sm font-extrabold text-white mt-0.5">347</p>
                      <p className="text-[9px] text-slate-400 mt-0.5">Peak: 6PM - 8PM</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[9px] text-slate-400">Retention Rate</p>
                      <p className="text-sm font-extrabold text-white mt-0.5">94.2%</p>
                      <p className="text-[9px] text-emerald-400 font-medium mt-0.5">+3.6% vs last month</p>
                    </div>
                  </div>

                  {/* Middle Row: Revenue Overview & Member Activity */}
                  <div className="grid grid-cols-12 gap-3">
                    {/* Revenue Area Chart */}
                    <div className="col-span-7 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[11px] font-bold text-white">Revenue Overview</span>
                        <span className="text-[9px] text-slate-400 bg-white/5 px-2 py-0.5 rounded">This Month ▾</span>
                      </div>
                      {/* Wave Chart graphic mockup */}
                      <div className="h-24 relative flex items-end pt-3">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 200 60">
                          <path
                            d="M 0,55 Q 30,35 60,45 T 120,25 T 180,15 T 200,10"
                            fill="none"
                            stroke="#00E5A8"
                            strokeWidth="2.5"
                          />
                          <circle cx="150" cy="18" r="4" fill="#00C896" />
                        </svg>
                        <div className="absolute top-1 left-28 bg-[#7C3AED]/70 border border-[#7C3AED]/50 px-2 py-0.5 rounded text-[8px] text-[#C4B5FD] font-mono">
                          $7,010 <br/> May 24
                        </div>
                      </div>
                      <div className="flex justify-between text-[8px] text-slate-500 font-mono mt-1">
                        <span>May 20</span>
                        <span>May 21</span>
                        <span>May 22</span>
                        <span>May 23</span>
                        <span>May 24</span>
                        <span>May 25</span>
                        <span>May 26</span>
                      </div>
                    </div>

                    {/* Member Activity Donut */}
                    <div className="col-span-5 p-3 rounded-xl bg-white/[0.03] border border-white/5 flex flex-col justify-between">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[11px] font-bold text-white">Member Activity</span>
                        <span className="text-[9px] text-slate-400">This Month ▾</span>
                      </div>
                      <div className="flex items-center justify-center my-1">
                        <div className="w-16 h-16 rounded-full border-4 border-emerald-500 border-t-[#7C3AED] flex items-center justify-center text-center">
                          <div>
                            <p className="text-[11px] font-bold text-white">1,284</p>
                            <p className="text-[7px] text-slate-400">Total</p>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-0.5 text-[8px]">
                        <div className="flex justify-between"><span className="text-emerald-400">● Active</span><span>87%</span></div>
                        <div className="flex justify-between"><span className="text-slate-400">● Inactive</span><span>8%</span></div>
                        <div className="flex justify-between"><span className="text-[#7C3AED]">● At Risk</span><span>5%</span></div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Row: Recent Check-ins & AI Retention Radar */}
                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-6 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[10px] font-bold text-white mb-2">Recent Check-ins</p>
                      <div className="space-y-1.5 text-[9px]">
                        {[
                          { name: 'Emma Davis', time: 'Today, 6:45 PM' },
                          { name: 'James Wilson', time: 'Today, 6:42 PM' },
                          { name: 'Olivia Martinez', time: 'Today, 6:41 PM' },
                          { name: 'Liam Taylor', time: 'Today, 6:38 PM' }
                        ].map((m, i) => (
                          <div key={i} className="flex justify-between items-center py-0.5 border-b border-white/5">
                            <div className="flex items-center gap-1.5">
                              <div className="w-4 h-4 rounded-full bg-slate-700 text-[8px] flex items-center justify-center text-white">{m.name[0]}</div>
                              <span className="text-slate-200 font-medium">{m.name}</span>
                            </div>
                            <span className="text-slate-500 text-[8px]">{m.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-6 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                      <p className="text-[10px] font-bold text-white mb-2">AI Retention Radar</p>
                      <div className="space-y-2 text-[9px]">
                        <div className="flex items-center justify-between p-1.5 rounded bg-[#00E5A8]/10 border border-[#00E5A8]/20">
                          <div><p className="font-bold text-[#00E5A8]">High Risk</p><p className="text-slate-400 text-[8px]">12 Members</p></div>
                          <span className="text-[8px] text-[#4AE5BE]">Need attention</span>
                        </div>
                        <div className="flex items-center justify-between p-1.5 rounded bg-yellow-500/10 border border-yellow-500/20">
                          <div><p className="font-bold text-yellow-400">At Risk</p><p className="text-slate-400 text-[8px]">28 Members</p></div>
                          <span className="text-[8px] text-yellow-300">Monitor closely</span>
                        </div>
                        <div className="flex items-center justify-between p-1.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                          <div><p className="font-bold text-emerald-400">Good Standing</p><p className="text-slate-400 text-[8px]">1,244 Members</p></div>
                          <span className="text-[8px] text-emerald-300">All good</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// ==========================================
// 3. STATS SECTION (Below Hero - Single 4-Card Row)
// ==========================================
const StatsSection = () => {
  const statsList = [
    {
      icon: HiOutlineOfficeBuilding,
      iconBg: 'bg-[#00E5A8]/10 text-[#00E5A8] border-[#00E5A8]/20',
      value: '1,200+',
      label: 'Gyms & Fitness Clubs',
      sub: 'Trust GymFlow'
    },
    {
      icon: HiOutlineUserGroup,
      iconBg: 'bg-[#7C3AED]/10 text-[#A78BFA] border-[#7C3AED]/20',
      value: '250,000+',
      label: 'Active Members',
      sub: 'Managed daily'
    },
    {
      icon: HiOutlineShieldCheck,
      iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      value: '99.98%',
      label: 'Uptime Guarantee',
      sub: 'Always reliable'
    },
    {
      icon: HiOutlineCurrencyDollar,
      iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      value: '$45M+',
      label: 'Processed Billing',
      sub: 'And growing'
    }
  ];

  return (
    <section style={{ padding: '80px 0', position: 'relative', zIndex: 10, borderTop: '1px solid rgba(255,255,255,0.06)', background: '#0B1020' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsList.map((stat, i) => {
            const IconComp = stat.icon;
            return (
              <div
                key={i}
                className="glass-card glass-card-hover p-8 flex flex-col items-center text-center"
              >
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-5 ${stat.iconBg}`}>
                  <IconComp size={22} />
                </div>
                <p className="text-3xl font-extrabold text-white tracking-tight mb-2">{stat.value}</p>
                <p className="text-sm font-semibold text-[#F8FAFC] mb-1.5">{stat.label}</p>
                <p className="text-xs font-medium text-[#94A3B8]">{stat.sub}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// 4. "SEE GYMFLOW IN ACTION" SECTION
// ==========================================
const InteractiveActionSection = () => {
  return (
    <section id="interactive-demo" style={{ padding: '100px 0', position: 'relative', zIndex: 10, borderTop: '1px solid rgba(255,255,255,0.06)', background: '#0B1020' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00E5A8]/10 border border-[#00E5A8]/20 text-[#00E5A8] text-xs font-bold uppercase tracking-widest mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E5A8] animate-pulse" />
              <span>Live Interactive Preview</span>
            </div>
            <h2 className="text-4xl font-extrabold text-white tracking-tight mb-5 leading-[1.2]">
              See GymFlow<br />In Action
            </h2>
            <p className="text-[#94A3B8] text-base leading-[1.75] mb-8">
              Experience the powerful dashboard that helps you manage your entire fitness business from one place.
            </p>
            <button className="btn-primary px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2">
              <span>Explore All Features</span>
              <HiArrowRight size={16} />
            </button>
          </div>

          {/* Right Interactive Dashboard Graphic */}
          <div className="lg:col-span-8 glass-card p-6 rounded-2xl border border-white/10 bg-[#111827]">
            
            {/* Top Bar */}
            <div className="grid grid-cols-4 gap-3 mb-6">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-xs text-slate-400">Monthly MRR</p>
                <p className="text-xl font-extrabold text-white mt-1">$48,650</p>
                <p className="text-xs text-emerald-400 font-semibold mt-1">+8.7% MoM</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-xs text-slate-400">Active Members</p>
                <p className="text-xl font-extrabold text-white mt-1">1,284</p>
                <p className="text-xs text-emerald-400 font-semibold mt-1">+12.4%</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-xs text-slate-400">Today's Check-ins</p>
                <p className="text-xl font-extrabold text-white mt-1">347</p>
                <p className="text-xs text-slate-400 font-medium mt-1">Peak: 6PM - 8PM</p>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5">
                <p className="text-xs text-slate-400">Retention Rate</p>
                <p className="text-xl font-extrabold text-white mt-1">94.2%</p>
                <p className="text-xs text-emerald-400 font-semibold mt-1">+3.6%</p>
              </div>
            </div>

            {/* Bottom Row: Chart & Top Performing Clubs */}
            <div className="grid grid-cols-12 gap-4">
              
              {/* Revenue Trajectory Area Chart */}
              <div className="col-span-7 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs font-bold text-white">Revenue Trajectory (2024 - 2025)</span>
                  <span className="text-xs text-slate-400 bg-white/5 px-2.5 py-1 rounded">2024 ▾</span>
                </div>
                <div className="h-36 relative flex items-end pt-4">
                  <svg className="w-full h-full overflow-visible" viewBox="0 0 300 80">
                    <path
                      d="M 0,70 Q 50,50 100,60 T 200,30 T 300,10"
                      fill="none"
                      stroke="#00E5A8"
                      strokeWidth="3"
                    />
                    <circle cx="300" cy="10" r="5" fill="#00C896" />
                  </svg>
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-2">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
                </div>
              </div>

              {/* Top Performing Clubs */}
              <div className="col-span-5 p-4 rounded-xl bg-white/[0.03] border border-white/5">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-white">Top Performing Clubs</span>
                  <span className="text-[10px] text-slate-400">All Clubs ▾</span>
                </div>
                <div className="space-y-2 text-xs">
                  {[
                    { name: 'FitZone Studio', rev: '$12,450', growth: '+12.4%' },
                    { name: 'Powerhouse Gym', rev: '$10,250', growth: '+8.7%' },
                    { name: 'Strength Factory', rev: '$8,950', growth: '+7.1%' },
                    { name: 'Core Fitness', rev: '$7,650', growth: '+6.3%' },
                    { name: 'Elite Training', rev: '$6,800', growth: '+5.8%' }
                  ].map((club, idx) => (
                    <div key={idx} className="flex justify-between items-center py-1 border-b border-white/5">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-[#7C3AED]/15 text-[#A78BFA] font-bold text-[9px] flex items-center justify-center">
                          {club.name[0]}
                        </div>
                        <span className="text-slate-200 font-medium text-[11px]">{club.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="font-bold text-white text-[11px] mr-2">{club.rev}</span>
                        <span className="text-emerald-400 text-[10px]">{club.growth}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

// ==========================================
// 5. "EVERYTHING YOU NEED TO SCALE" FEATURES SECTION (Matching Image 1)
// ==========================================
const FeaturesSection = () => {
  const mainFeatures = [
    {
      icon: HiOutlineUserGroup,
      iconBg: 'bg-[#00E5A8]/10 text-[#00E5A8] border-[#00E5A8]/20',
      title: 'Member Management',
      desc: 'Manage members, memberships, renewals, and communication effortlessly.'
    },
    {
      icon: HiOutlineQrcode,
      iconBg: 'bg-[#7C3AED]/10 text-[#A78BFA] border-[#7C3AED]/20',
      title: 'Smart Check-ins',
      desc: 'QR code check-ins, attendance tracking, and real-time dashboards.'
    },
    {
      icon: HiOutlineCurrencyDollar,
      iconBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      title: 'Automated Billing',
      desc: 'Automate recurring payments, invoices, and reduce churn significantly.'
    },
    {
      icon: HiOutlineChartBar,
      iconBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      title: 'AI Insights',
      desc: 'AI-powered analytics to predict retention, churn, and business growth.'
    },
    {
      icon: HiOutlineAcademicCap,
      iconBg: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
      title: 'Trainer Management',
      desc: 'Manage trainers, schedules, workouts, and performance metrics.'
    }
  ];

  return (
    <section id="features" style={{ padding: '100px 0', position: 'relative', zIndex: 10, borderTop: '1px solid rgba(255,255,255,0.06)', background: '#0B1020' }} className="bg-grid-pattern text-center">
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 32px' }}>
        
        {/* Header */}
        <div className="max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-[#7C3AED]/10 border border-[#7C3AED]/20 text-[#A78BFA] mb-5">
            Powerful Features
          </span>
          <h2 className="text-4xl font-extrabold text-white tracking-tight mb-4">
            Everything You Need to Scale
          </h2>
          <p className="text-[#94A3B8] text-base leading-relaxed">
            From member management to advanced analytics, we've got you covered.
          </p>
        </div>

        {/* 5-Column Feature Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-14">
          {mainFeatures.map((feat, idx) => {
            const IconC = feat.icon;

            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card glass-card-hover p-7 text-left flex flex-col h-full"
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 ${feat.iconBg}`}>
                    <IconC size={22} />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2.5">{feat.title}</h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {feat.description || feat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Button */}
        <div className="flex justify-center">
          <button className="btn-primary px-8 py-3.5 rounded-xl text-sm font-bold flex items-center gap-2">
            <span>View All Features</span>
            <HiArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
};

// ==========================================
// 6. AI CAPABILITIES SHOWCASE
// ==========================================
const AiCapabilitiesSection = () => {
  const [aiPrompt, setAiPrompt] = useState('Predict churn for members with low attendance');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiOutput, setAiOutput] = useState(null);

  const handleRunAi = () => {
    setIsAnalyzing(true);
    setAiOutput(null);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAiOutput({
        riskCount: 4,
        topMember: 'Daniel Brown (Suspended attendance 14 days)',
        recommendation: 'Send automated 20% discount offer + complimentary PT session with Coach Derek Stone.',
        estimatedRevenueSaved: '$620 / mo'
      });
    }, 1200);
  };

  return (
    <section id="ai-engine" className="py-32 relative z-10 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#7C3AED]/10 border border-[#7C3AED]/25 text-[#A78BFA] text-xs font-bold uppercase tracking-wider mb-6">
              <HiOutlineSparkles size={16} className="text-[#7C3AED]" />
              <span>AI RETENTION ENGINE</span>
            </div>
            <h2 className="text-4xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Predict member churn <br />
              <span className="text-gradient-rose-blue">before it happens.</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed mb-8 font-medium">
              FlowAI analyzes over 40+ attendance and behavioral metrics to identify disengaged members automatically and initiate win-back sequences.
            </p>

            <div className="space-y-4">
              {[
                { title: 'Predictive Churn Radar', desc: 'Identifies members at risk 21 days before they stop coming.' },
                { title: 'Automated AI Win-Back SMS', desc: 'Sends personalized incentive messages automatically.' },
                { title: 'Smart Roster Optimization', desc: 'Aligns trainer schedules with peak member attendance hours.' }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/10">
                  <div className="w-8 h-8 rounded-lg bg-[#7C3AED]/15 text-[#7C3AED] flex items-center justify-center shrink-0 mt-0.5">
                    <HiOutlineCheckCircle size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{item.title}</h4>
                    <p className="text-slate-400 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right AI Prompt Simulator Box */}
          <div className="glass-card p-7 rounded-2xl border border-[#7C3AED]/25 shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/15 border border-rose-500/40 flex items-center justify-center text-[#A78BFA]">
                  <HiOutlineSparkles size={22} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">FlowAI Engine Assistant</h4>
                  <p className="text-xs text-[#7C3AED] font-mono">Status: Connected to Live Database</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#7C3AED]/15 text-[#A78BFA] text-[10px] font-mono uppercase font-bold">
                GPT-4o Engine
              </span>
            </div>

            <div className="space-y-4 mb-6">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Simulate AI Prompt Query
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  className="glass-input flex-1 px-4 py-3 rounded-xl text-sm font-medium"
                />
                <button
                  onClick={handleRunAi}
                  disabled={isAnalyzing}
                  className="px-5 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm transition-colors flex items-center gap-2 shrink-0 disabled:opacity-50"
                >
                  {isAnalyzing ? (
                    <HiOutlineRefresh className="animate-spin" size={18} />
                  ) : (
                    <>
                      <span>Run AI</span>
                      <HiOutlineSparkles size={16} />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-slate-950/80 border border-white/10 min-h-[160px] flex flex-col justify-center">
              {isAnalyzing && (
                <div className="text-center py-6">
                  <HiOutlineRefresh size={28} className="animate-spin text-[#7C3AED] mx-auto mb-2" />
                  <p className="text-xs font-mono text-slate-400">Analyzing 1,284 member telemetry logs...</p>
                </div>
              )}

              {!isAnalyzing && !aiOutput && (
                <p className="text-xs text-slate-500 text-center font-mono">
                  Click "Run AI" to test real-time member retention prediction engine.
                </p>
              )}

              {!isAnalyzing && aiOutput && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#7C3AED] font-bold">Analysis Complete</span>
                    <span className="text-emerald-400 font-bold">Est. Rev Saved: {aiOutput.estimatedRevenueSaved}</span>
                  </div>
                  <p className="text-sm font-bold text-white">{aiOutput.recommendation}</p>
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300 font-mono">
                    High Risk Member: {aiOutput.topMember}
                  </div>
                </motion.div>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

// ==========================================
// 7. TESTIMONIALS SECTION
// ==========================================
const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-32 relative z-10 border-t border-white/10 bg-grid-pattern">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#00E5A8]/10 border border-[#00E5A8]/25 text-[#00E5A8] inline-block mb-4">
            TESTIMONIALS
          </span>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Loved by Gym Owners Worldwide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.slice(0, 3).map((t, idx) => (
            <div
              key={t.id}
              className="glass-card p-8 rounded-2xl border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-5">
                  {[...Array(t.rating)].map((_, i) => (
                    <HiStar key={i} className="text-yellow-400" size={18} />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-8 italic font-medium">
                  "{t.text}"
                </p>
              </div>
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E5A8] to-[#00C896] flex items-center justify-center font-bold text-white text-xs">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// 8. PRICING SECTION
// ==========================================
const PricingSection = () => {
  const [annualBilling, setAnnualBilling] = useState(true);

  return (
    <section id="pricing" className="py-32 relative z-10 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#00E5A8]/10 border border-[#00E5A8]/25 text-[#00E5A8] inline-block mb-4">
            PRICING PLANS
          </span>
          <h2 className="text-4xl font-extrabold text-white tracking-tight mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-slate-400 text-base font-medium mb-8">
            Choose the right plan for your gym. No hidden fees.
          </p>

          <div className="inline-flex items-center gap-3 p-1.5 rounded-full bg-white/5 border border-white/10">
            <button
              onClick={() => setAnnualBilling(false)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                !annualBilling ? 'bg-white/10 text-white' : 'text-slate-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnualBilling(true)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                annualBilling ? 'bg-[#00E5A8] text-white' : 'text-slate-400'
              }`}
            >
              <span>Annual</span>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[9px] uppercase">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan) => {
            const calculatedPrice = annualBilling ? Math.round(plan.price * 0.8) : plan.price;

            return (
              <div
                key={plan.name}
                className={`glass-card p-8 rounded-2xl relative flex flex-col justify-between ${
                  plan.popular
                    ? 'border-2 border-red-500 bg-red-950/20 shadow-2xl'
                    : 'border-white/10'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#00E5A8] text-white text-[10px] font-extrabold tracking-wider uppercase">
                    MOST POPULAR
                  </div>
                )}

                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-slate-400 text-xs mb-6 h-10 font-medium">{plan.description}</p>
                  
                  <div className="flex items-baseline gap-1 mb-8 pb-6 border-b border-white/10">
                    <span className="text-4xl font-extrabold text-white">${calculatedPrice}</span>
                    <span className="text-slate-400 text-xs font-medium">/ month</span>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs text-slate-200 font-medium">
                        <HiOutlineCheck className="text-[#00E5A8] shrink-0 text-base" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/register"
                  className={`w-full py-3.5 rounded-xl text-center font-bold text-sm transition-all ${
                    plan.popular
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// 9. FAQ ACCORDION SECTION
// ==========================================
const FAQSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-32 relative z-10 border-t border-white/10 bg-grid-pattern">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="px-3.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-[#7C3AED]/10 border border-[#7C3AED]/25 text-[#7C3AED] inline-block mb-4">
            FAQ
          </span>
          <h2 className="text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;

            return (
              <div
                key={idx}
                className="glass-card rounded-xl border border-white/10 overflow-hidden"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4"
                >
                  <span className="text-base font-bold text-white">{item.question}</span>
                  <HiOutlineChevronDown
                    size={18}
                    className={`text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#00E5A8]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6 text-slate-300 text-xs leading-relaxed font-medium"
                    >
                      {item.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// 10. FOOTER
// ==========================================
const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0B1020] pt-20 pb-12 relative z-10 text-slate-400 text-xs">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-16">
          
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00E5A8] to-[#00C896] flex items-center justify-center text-white font-extrabold">
                <HiOutlineLightningBolt size={18} />
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">GymFlow</span>
            </Link>
            <p className="text-slate-400 text-xs max-w-sm font-medium leading-relaxed">
              The next-generation gym management system designed to streamline operations and scale revenue.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#features" className="hover:text-[#00E5A8]">Features</a></li>
              <li><a href="#ai-engine" className="hover:text-[#00E5A8]">AI Engine</a></li>
              <li><a href="#billing" className="hover:text-[#00E5A8]">Billing</a></li>
              <li><a href="#pricing" className="hover:text-[#00E5A8]">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Solutions</h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#interactive-demo" className="hover:text-[#00E5A8]">Gym Owners</a></li>
              <li><a href="#trainers" className="hover:text-[#00E5A8]">Personal Trainers</a></li>
              <li><a href="#members" className="hover:text-[#00E5A8]">Members</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5 font-medium">
              <li><a href="#" className="hover:text-[#00E5A8]">About</a></li>
              <li><a href="#" className="hover:text-[#00E5A8]">Privacy</a></li>
              <li><a href="#" className="hover:text-[#00E5A8]">Terms</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} GymFlow Inc. All rights reserved.</p>
          <p>Production Ready UI/UX System.</p>
        </div>
      </div>
    </footer>
  );
};

// ==========================================
// MAIN LANDING PAGE COMPONENT
// ==========================================
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0B1020] text-[#F8FAFC] selection:bg-[#00E5A8]/30 font-sans">
      <Navbar />
      <main className="relative z-0">
        <HeroSection />
        <StatsSection />
        <InteractiveActionSection />
        <FeaturesSection />
        <AiCapabilitiesSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
