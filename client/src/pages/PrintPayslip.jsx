import { Printer } from 'lucide-react';

const payslip = {
  companyName: 'Northstar HR',
  employeeName: 'Ava Patel',
  employeeId: 'EMP-1024',
  department: 'Engineering',
  designation: 'Frontend Developer',
  payPeriod: 'July 2026',
  earnings: [
    { label: 'Basic Salary', amount: 6500 },
    { label: 'Bonus', amount: 500 },
  ],
  deductions: [
    { label: 'Tax', amount: 180 },
    { label: 'Insurance', amount: 120 },
  ],
  netSalary: 6700,
};

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const PrintPayslip = () => {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 print:bg-white print:px-0 print:py-0">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm print:shadow-none print:border-0 print:p-0">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 print:flex-row print:items-center print:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700">
              <span className="text-lg font-semibold">NH</span>
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">{payslip.companyName}</h1>
              <p className="text-sm text-slate-500">Payslip for {payslip.payPeriod}</p>
            </div>
          </div>

          <button
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-sky-700 print:hidden"
          >
            <Printer size={16} />
            Print Payslip
          </button>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <h2 className="text-lg font-semibold text-slate-900">Employee Details</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex justify-between">
                <span>Employee Name</span>
                <span className="font-medium text-slate-900">{payslip.employeeName}</span>
              </div>
              <div className="flex justify-between">
                <span>Employee ID</span>
                <span className="font-medium text-slate-900">{payslip.employeeId}</span>
              </div>
              <div className="flex justify-between">
                <span>Department</span>
                <span className="font-medium text-slate-900">{payslip.department}</span>
              </div>
              <div className="flex justify-between">
                <span>Designation</span>
                <span className="font-medium text-slate-900">{payslip.designation}</span>
              </div>
              <div className="flex justify-between">
                <span>Pay Period</span>
                <span className="font-medium text-slate-900">{payslip.payPeriod}</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5">
            <h2 className="text-lg font-semibold text-slate-900">Net Salary</h2>
            <p className="mt-3 text-4xl font-semibold text-sky-700">{currency.format(payslip.netSalary)}</p>
            <p className="mt-2 text-sm text-slate-500">Amount payable for this period</p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-5">
            <h3 className="text-base font-semibold text-slate-900">Earnings</h3>
            <div className="mt-4 space-y-3">
              {payslip.earnings.map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-medium text-slate-900">{currency.format(item.amount)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 p-5">
            <h3 className="text-base font-semibold text-slate-900">Deductions</h3>
            <div className="mt-4 space-y-3">
              {payslip.deductions.map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">{item.label}</span>
                  <span className="font-medium text-slate-900">{currency.format(item.amount)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-700">Net Salary</span>
            <span className="text-xl font-semibold text-slate-900">{currency.format(payslip.netSalary)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintPayslip;