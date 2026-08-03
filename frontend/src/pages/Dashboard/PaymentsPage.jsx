import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineDownload, HiOutlineCash } from 'react-icons/hi';
import PageToolbar from '../../components/common/PageToolbar';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Table from '../../components/common/Table';
import Badge from '../../components/common/Badge';
import StatsCard from '../../components/common/StatsCard';
import Button from '../../components/common/Button';
import { PAYMENTS } from '../../utils/data';

const PaymentsPage = () => {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = PAYMENTS.filter((p) => {
    const matchSearch = p.member.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'All' || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalPaid = PAYMENTS.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);
  const totalPending = PAYMENTS.filter(p => p.status === 'Pending').reduce((sum, p) => sum + p.amount, 0);
  const totalFailed = PAYMENTS.filter(p => p.status === 'Failed').length;

  const columns = [
    { key: 'id', label: 'Transaction ID', render: (val) => <span className="text-emerald-400 font-mono text-xs">{val}</span> },
    { key: 'member', label: 'Member', sortable: true, render: (val) => <span className="text-white text-sm font-medium">{val}</span> },
    { key: 'plan', label: 'Plan', render: (val) => <span className="text-slate-300 text-sm">{val}</span> },
    { key: 'amount', label: 'Amount', sortable: true, align: 'right', render: (val) => <span className="text-white font-semibold">${val}</span> },
    { key: 'date', label: 'Date', sortable: true, render: (val) => <span className="text-slate-400 text-xs">{val}</span> },
    { key: 'method', label: 'Method', render: (val) => <span className="text-slate-300 text-sm">{val}</span> },
    {
      key: 'status',
      label: 'Status',
      render: (val) => (
        <Badge
          variant={val === 'Paid' ? 'success' : val === 'Failed' ? 'danger' : val === 'Pending' ? 'warning' : 'info'}
          dot
        >
          {val}
        </Badge>
      ),
    },
    {
      key: 'receipt_action',
      label: '',
      align: 'right',
      render: () => (
        <button className="text-xs text-slate-400 hover:text-white transition-colors">Receipt</button>
      ),
    },
  ];

  return (
    <DashboardLayout title="Payments" breadcrumb="GymFlow HQ · Payments">
      <div className="space-y-5">
        {/* Stats */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:20 }}>
          <StatsCard title="Total Collected" value={totalPaid} format="currency" prefix="$" icon={<HiOutlineCash size={22} />} color="#10B981" change={8.7} />
          <StatsCard title="Pending" value={totalPending} format="currency" prefix="$" icon={<HiOutlineCash size={22} />} color="#F59E0B" />
          <StatsCard title="Failed Payments" value={totalFailed} icon={<HiOutlineCash size={22} />} color="#EF4444" change={-2} />
        </div>

        {/* Toolbar */}
        <PageToolbar
          title="Transactions"
          subtitle={`${filtered.length} records`}
          search={search}
          onSearch={setSearch}
          searchPlaceholder="Search transactions…"
          actions={
            <PageToolbar.Btn icon={<HiOutlineDownload size={14} />}>Export CSV</PageToolbar.Btn>
          }
        />

        {/* Status filter chips */}
        <div style={{ display:'flex', alignItems:'center', gap:6, flexWrap:'wrap' }}>
          {['All', 'Paid', 'Pending', 'Failed', 'Refunded'].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              style={{
                padding: '4px 12px',
                borderRadius: 6,
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: 'none',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s',
                background: filterStatus === s ? 'rgba(16,185,129,0.15)' : 'transparent',
                color: filterStatus === s ? '#10B981' : '#64748B',
              }}
            >{s}</button>
          ))}
        </div>

        {/* Table */}
        <div className="glass rounded-2xl" style={{ overflowX:'auto' }}>
          <Table columns={columns} data={filtered} />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PaymentsPage;
