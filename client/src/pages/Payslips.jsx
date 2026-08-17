import { useMemo, useState } from 'react';
import { Download, Eye, Search } from 'lucide-react';

const payslipData = [
  {
    id: 'EMP-1024',
    name: 'Ava Patel',
    department: 'Engineering',
    month: 'July 2026',
    basicSalary: 6500,
    bonus: 500,
    deductions: 200,
    netSalary: 6800,
    status: 'Paid',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'EMP-1025',
    name: 'Noah Kim',
    department: 'HR',
    month: 'July 2026',
    basicSalary: 5400,
    bonus: 300,
    deductions: 150,
    netSalary: 5550,
    status: 'Pending',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'EMP-1026',
    name: 'Mia Chen',
    department: 'Finance',
    month: 'July 2026',
    basicSalary: 6100,
    bonus: 450,
    deductions: 180,
    netSalary: 6370,
    status: 'Paid',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'EMP-1027',
    name: 'Liam Johnson',
    department: 'Operations',
    month: 'June 2026',
    basicSalary: 5900,
    bonus: 400,
    deductions: 220,
    netSalary: 6080,
    status: 'Paid',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
  },
];

const statusStyles = {
  Paid: 'bg-emerald-50 text-emerald-700',
  Pending: 'bg-amber-50 text-amber-700',
};

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const Payslips = () => {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All');
  const [month, setMonth] = useState('All');

  const departments = ['All', ...new Set(payslipData.map((item) => item.department))];
  const months = ['All', ...new Set(payslipData.map((item) => item.month))];

  const filteredPayslips = useMemo(() => {
    return payslipData.filter((item) => {
      const matchesQuery =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.id.toLowerCase().includes(query.toLowerCase());
      const matchesDepartment = department === 'All' || item.department === department;
      const matchesMonth = month === 'All' || item.month === month;
      return matchesQuery && matchesDepartment && matchesMonth;
    });
  }, [query, department, month]);

  const summary = {
    totalEmployeesPaid: payslipData.filter((item) => item.status === 'Paid').length,
    totalMonthlyPayroll: payslipData.reduce((sum, item) => sum + item.netSalary, 0),
    averageSalary: Math.round(payslipData.reduce((sum, item) => sum + item.netSalary, 0) / payslipData.length),
    pendingPayslips: payslipData.filter((item) => item.status === 'Pending').length,
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-600">Payroll</p>
        <h1 className="page-title">Payslip overview</h1>
        <p className="page-subtitle">Review payroll summaries and download payslips for your team.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total Employees Paid', value: summary.totalEmployeesPaid, tone: 'sky' },
          { label: 'Total Monthly Payroll', value: currency.format(summary.totalMonthlyPayroll), tone: 'emerald' },
          { label: 'Average Salary', value: currency.format(summary.averageSalary), tone: 'amber' },
          { label: 'Pending Payslips', value: summary.pendingPayslips, tone: 'violet' },
        ].map((item) => (
          <div key={item.label} className="card p-4">
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-2 text-xl font-semibold text-slate-900">{item.value}</p>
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
                placeholder="Search by employee name or ID"
                className="pl-9"
              />
            </label>

            <select value={department} onChange={(event) => setDepartment(event.target.value)} className="w-full sm:w-48">
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? 'All Departments' : item}
                </option>
              ))}
            </select>

            <select value={month} onChange={(event) => setMonth(event.target.value)} className="w-full sm:w-48">
              {months.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? 'All Months' : item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="table-modern min-w-[1100px]">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Month</th>
                <th>Basic Salary</th>
                <th>Bonus</th>
                <th>Deductions</th>
                <th>Net Salary</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayslips.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img src={item.photo} alt={item.name} className="h-10 w-10 rounded-full object-cover" />
                      <div>
                        <p className="font-medium text-slate-800">{item.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-slate-600">{item.id}</td>
                  <td className="text-slate-600">{item.department}</td>
                  <td className="text-slate-600">{item.month}</td>
                  <td className="text-slate-600">{currency.format(item.basicSalary)}</td>
                  <td className="text-slate-600">{currency.format(item.bonus)}</td>
                  <td className="text-slate-600">{currency.format(item.deductions)}</td>
                  <td className="font-semibold text-slate-900">{currency.format(item.netSalary)}</td>
                  <td>
                    <span className={`badge ${statusStyles[item.status]}`}>{item.status}</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50" aria-label={`View payslip for ${item.name}`}>
                        <Eye size={15} />
                      </button>
                      <button className="rounded-full border border-slate-200 p-2 text-sky-600 transition hover:bg-sky-50" aria-label={`Download payslip for ${item.name}`}>
                        <Download size={15} />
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

export default Payslips;