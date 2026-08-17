import { useMemo, useState } from 'react';
import { CalendarDays, Search } from 'lucide-react';

const attendanceData = [
  {
    id: 'EMP-1024',
    name: 'Ava Patel',
    department: 'Engineering',
    date: '2026-07-27',
    checkIn: '09:00 AM',
    checkOut: '06:00 PM',
    workingHours: '8h 30m',
    status: 'Present',
  },
  {
    id: 'EMP-1025',
    name: 'Noah Kim',
    department: 'HR',
    date: '2026-07-27',
    checkIn: '10:15 AM',
    checkOut: '05:45 PM',
    workingHours: '7h 30m',
    status: 'Late',
  },
  {
    id: 'EMP-1026',
    name: 'Mia Chen',
    department: 'Finance',
    date: '2026-07-27',
    checkIn: '—',
    checkOut: '—',
    workingHours: '0h',
    status: 'Absent',
  },
  {
    id: 'EMP-1027',
    name: 'Liam Johnson',
    department: 'Operations',
    date: '2026-07-27',
    checkIn: '08:50 AM',
    checkOut: '05:30 PM',
    workingHours: '8h 40m',
    status: 'Present',
  },
];

const statusStyles = {
  Present: 'bg-emerald-50 text-emerald-700',
  Late: 'bg-amber-50 text-amber-700',
  Absent: 'bg-rose-50 text-rose-700',
};

const Attendance = () => {
  const [query, setQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('2026-07-27');

  const filteredAttendance = useMemo(() => {
    return attendanceData.filter((entry) => {
      const matchesQuery =
        entry.name.toLowerCase().includes(query.toLowerCase()) ||
        entry.id.toLowerCase().includes(query.toLowerCase());
      const matchesDate = entry.date === selectedDate;
      return matchesQuery && matchesDate;
    });
  }, [query, selectedDate]);

  const summary = {
    total: attendanceData.length,
    present: attendanceData.filter((entry) => entry.status === 'Present').length,
    absent: attendanceData.filter((entry) => entry.status === 'Absent').length,
    late: attendanceData.filter((entry) => entry.status === 'Late').length,
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-600">Attendance</p>
        <h1 className="page-title">Daily attendance overview</h1>
        <p className="page-subtitle">Review team attendance records and quickly spot irregularities.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Total Employees', value: summary.total, tone: 'sky' },
          { label: 'Present', value: summary.present, tone: 'emerald' },
          { label: 'Absent', value: summary.absent, tone: 'rose' },
          { label: 'Late', value: summary.late, tone: 'amber' },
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
                placeholder="Search by employee name or ID"
                className="pl-9"
              />
            </label>

            <label className="relative flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
              <CalendarDays size={16} className="text-slate-400" />
              <input
                type="date"
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
                className="border-0 bg-transparent p-0 text-sm outline-none"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="table-modern min-w-[900px]">
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Working Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttendance.map((entry) => (
                <tr key={entry.id}>
                  <td className="font-medium text-slate-800">{entry.name}</td>
                  <td className="text-slate-600">{entry.id}</td>
                  <td className="text-slate-600">{entry.department}</td>
                  <td className="text-slate-600">{entry.date}</td>
                  <td className="text-slate-600">{entry.checkIn}</td>
                  <td className="text-slate-600">{entry.checkOut}</td>
                  <td className="text-slate-600">{entry.workingHours}</td>
                  <td>
                    <span className={`badge ${statusStyles[entry.status]}`}>{entry.status}</span>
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

export default Attendance;