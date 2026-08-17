import { ArrowUpRight, BriefcaseBusiness, DollarSign, ShieldCheck, Users2 } from 'lucide-react';

const summaryCards = [
  { label: 'Total Employees', value: '248', detail: '+12% from last month', icon: Users2, tone: 'sky' },
  { label: 'Present Today', value: '221', detail: '89% attendance rate', icon: ShieldCheck, tone: 'emerald' },
  { label: 'Pending Leaves', value: '14', detail: '3 awaiting approval', icon: BriefcaseBusiness, tone: 'amber' },
  { label: 'Monthly Payroll', value: '$184K', detail: 'Processed on 25th', icon: DollarSign, tone: 'violet' },
];

const activities = [
  { name: 'Mina R.', role: 'Approved 4 leave requests', time: '09:30 AM' },
  { name: 'Daniel K.', role: 'Reviewed payroll updates', time: '11:00 AM' },
  { name: 'Sofia L.', role: 'Updated attendance records', time: '01:15 PM' },
];

const toneStyles = {
  sky: 'bg-sky-100 text-sky-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  amber: 'bg-amber-100 text-amber-700',
  violet: 'bg-violet-100 text-violet-700',
};

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="page-header">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-600">Admin Dashboard</p>
        <h1 className="page-title">Employee Operations Overview</h1>
        <p className="page-subtitle">Monitor team performance, attendance, and HR activity at a glance.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map(({ label, value, detail, icon: Icon, tone }) => (
          <div key={label} className="card card-hover p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
              </div>
              <div className={`rounded-2xl p-2 ${toneStyles[tone]}`}>
                <Icon size={18} />
              </div>
            </div>
            <p className="mt-4 flex items-center gap-1 text-sm text-slate-500">
              <span>{detail}</span>
              <ArrowUpRight size={14} />
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Recent Activities</h2>
              <p className="mt-1 text-sm text-slate-500">Latest updates from HR and team operations.</p>
            </div>
            <button className="btn-secondary">View all</button>
          </div>

          <div className="mt-5 space-y-3">
            {activities.map((item) => (
              <div key={item.name} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3">
                <div>
                  <p className="font-medium text-slate-800">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
                <span className="text-sm text-slate-500">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-semibold text-slate-900">Team Pulse</h2>
          <p className="mt-1 text-sm text-slate-500">A quick snapshot of team health for the week.</p>

          <div className="mt-5 rounded-2xl bg-sky-50 p-4 text-sky-800">
            <p className="text-3xl font-semibold">87%</p>
            <p className="mt-1 text-sm">Productive hours logged</p>
          </div>

          <div className="mt-4 rounded-2xl border border-slate-100 p-4">
            <p className="text-sm font-semibold text-slate-900">Next review</p>
            <p className="mt-1 text-sm text-slate-500">Performance discussions are scheduled for Friday at 4:00 PM.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;