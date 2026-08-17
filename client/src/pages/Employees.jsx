import { useMemo, useState } from 'react';
import { Eye, PencilLine, Plus, Search, Trash2 } from 'lucide-react';

const employeesData = [
  {
    id: 'EMP-1024',
    name: 'Ava Patel',
    department: 'Engineering',
    position: 'Frontend Developer',
    status: 'Active',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'EMP-1025',
    name: 'Noah Kim',
    department: 'HR',
    position: 'HR Manager',
    status: 'On Leave',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'EMP-1026',
    name: 'Mia Chen',
    department: 'Finance',
    position: 'Finance Analyst',
    status: 'Active',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'EMP-1027',
    name: 'Liam Johnson',
    department: 'Operations',
    position: 'Operations Lead',
    status: 'Inactive',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
  },
];

const statusStyles = {
  Active: 'bg-emerald-50 text-emerald-700',
  'On Leave': 'bg-amber-50 text-amber-700',
  Inactive: 'bg-slate-100 text-slate-700',
};

const Employees = () => {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('All');

  const departments = ['All', ...new Set(employeesData.map((employee) => employee.department))];

  const filteredEmployees = useMemo(() => {
    return employeesData.filter((employee) => {
      const matchesQuery =
        employee.name.toLowerCase().includes(query.toLowerCase()) ||
        employee.id.toLowerCase().includes(query.toLowerCase()) ||
        employee.position.toLowerCase().includes(query.toLowerCase());

      const matchesDepartment = department === 'All' || employee.department === department;

      return matchesQuery && matchesDepartment;
    });
  }, [query, department]);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-600">Employee Directory</p>
        <h1 className="page-title">Manage your team</h1>
        <p className="page-subtitle">Search employees, filter by department, and review their current status.</p>
      </div>

      <div className="card p-4 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name, ID or position"
                className="pl-9"
              />
            </label>

            <select
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              className="w-full sm:w-48"
            >
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item === 'All' ? 'All Departments' : item}
                </option>
              ))}
            </select>
          </div>

          <button className="btn-primary flex items-center justify-center gap-2">
            <Plus size={16} />
            Add Employee
          </button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="table-modern min-w-[760px]">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Department</th>
                <th>Position</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <img
                        src={employee.photo}
                        alt={employee.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium text-slate-800">{employee.name}</p>
                        <p className="text-sm text-slate-500">{employee.email || 'employee@example.com'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-slate-600">{employee.id}</td>
                  <td className="text-slate-600">{employee.department}</td>
                  <td className="text-slate-600">{employee.position}</td>
                  <td>
                    <span className={`badge ${statusStyles[employee.status]}`}>{employee.status}</span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50" aria-label={`View ${employee.name}`}>
                        <Eye size={15} />
                      </button>
                      <button className="rounded-full border border-slate-200 p-2 text-slate-600 transition hover:bg-slate-50" aria-label={`Edit ${employee.name}`}>
                        <PencilLine size={15} />
                      </button>
                      <button className="rounded-full border border-slate-200 p-2 text-rose-600 transition hover:bg-rose-50" aria-label={`Delete ${employee.name}`}>
                        <Trash2 size={15} />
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

export default Employees;