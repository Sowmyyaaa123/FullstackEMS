import { useMemo, useState } from 'react';
import { Check, Eye, Search, X } from 'lucide-react';

const leaveRequests = [
  {
    id: 'LV-1001',
    employeeName: 'Ava Patel',
    employeeId: 'EMP-1024',
    leaveType: 'Annual Leave',
    fromDate: '2026-07-10',
    toDate: '2026-07-12',
    days: 3,
    reason: 'Family trip',
    status: 'Pending',
  },
  {
    id: 'LV-1002',
    employeeName: 'Noah Kim',
    employeeId: 'EMP-1025',
    leaveType: 'Sick Leave',
    fromDate: '2026-07-14',
    toDate: '2026-07-15',
    days: 2,
    reason: 'Medical appointment',
    status: 'Approved',
  },
  {
    id: 'LV-1003',
    employeeName: 'Mia Chen',
    employeeId: 'EMP-1026',
    leaveType: 'Personal Leave',
    fromDate: '2026-07-20',
    toDate: '2026-07-20',
    days: 1,
    reason: 'Personal matters',
    status: 'Rejected',
  },
  {
    id: 'LV-1004',
    employeeName: 'Liam Johnson',
    employeeId: 'EMP-1027',
    leaveType: 'Annual Leave',
    fromDate: '2026-07-25',
    toDate: '2026-07-28',
    days: 4,
    reason: 'Vacation',
    status: 'Pending',
  },
];

const statusStyles = {
  Pending: 'bg-amber-50 text-amber-700',
  Approved: 'bg-emerald-50 text-emerald-700',
  Rejected: 'bg-rose-50 text-rose-700',
};

const Leave = () => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredRequests = useMemo(() => {
    return leaveRequests.filter((request) => {
      const matchesQuery =
        request.employeeName.toLowerCase().includes(query.toLowerCase()) ||
        request.employeeId.toLowerCase().includes(query.toLowerCase()) ||
        request.leaveType.toLowerCase().includes(query.toLowerCase());

      const matchesStatus = statusFilter === 'All' || request.status === statusFilter;

      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  const summary = {
    total: leaveRequests.length,
    pending: leaveRequests.filter((request) => request.status === 'Pending').length,
    approved: leaveRequests.filter((request) => request.status === 'Approved').length,
    rejected: leaveRequests.filter((request) => request.status === 'Rejected').length,
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-600">Leave Management</p>
        <h1 className="page-title">Review employee leave requests</h1>
        <p className="page-subtitle">Manage pending requests and keep leave records organized.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Total Requests', value: summary.total, tone: 'sky' },
          { label: 'Pending', value: summary.pending, tone: 'amber' },
          { label: 'Approved', value: summary.approved, tone: 'emerald' },
          { label: 'Rejected', value: summary.rejected, tone: 'rose' },
        ].map((item) => (
          <div key={item.label} className="card p-4">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="card p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by employee or leave type"
                className="pl-9"
              />
            </label>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full sm:w-48"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="table-modern min-w-[1000px]">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Employee ID</th>
                <th>Leave Type</th>
                <th>From Date</th>
                <th>To Date</th>
                <th>Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td className="font-medium text-slate-800">{request.employeeName}</td>
                  <td className="text-slate-600">{request.employeeId}</td>
                  <td className="text-slate-600">{request.leaveType}</td>
                  <td className="text-slate-600">{request.fromDate}</td>
                  <td className="text-slate-600">{request.toDate}</td>
                  <td className="text-slate-600">{request.days}</td>
                  <td className="text-slate-600">{request.reason}</td>
                  <td>
                    <span className={`badge ${statusStyles[request.status]}`}>{request.status}</span>
                  </td>
                  <td>
                    <div className="flex flex-wrap items-center gap-2">
                      <button className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50" aria-label={`View details for ${request.employeeName}`}>
                        <Eye size={15} />
                      </button>
                      <button className="rounded-full border border-emerald-200 p-2 text-emerald-600 transition hover:bg-emerald-50" aria-label={`Approve ${request.employeeName}`}>
                        <Check size={15} />
                      </button>
                      <button className="rounded-full border border-rose-200 p-2 text-rose-600 transition hover:bg-rose-50" aria-label={`Reject ${request.employeeName}`}>
                        <X size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leave;