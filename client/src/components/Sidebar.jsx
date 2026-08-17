import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  BadgeCheck,
  CalendarClock,
  FileText,
  LayoutDashboard,
  Menu,
  PanelsTopLeft,
  Settings,
  Users,
  X,
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/employees', label: 'Employees', icon: Users },
  { path: '/attendance', label: 'Attendance', icon: CalendarClock },
  { path: '/leave', label: 'Leave', icon: BadgeCheck },
  { path: '/payslips', label: 'Payslips', icon: FileText },
  { path: '/settings', label: 'Settings', icon: Settings },
];

const Sidebar = () => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        className="fixed left-4 top-4 z-50 rounded-full border border-sky-200 bg-white/90 p-2 text-slate-700 shadow-sm backdrop-blur lg:hidden"
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation"
      >
        <Menu size={18} />
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-sky-100 bg-white/95 px-5 py-6 shadow-[12px_0_40px_-16px_rgba(14,116,144,0.12)] backdrop-blur transition-transform duration-300 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-sky-100 p-2.5 text-sky-700">
              <PanelsTopLeft size={18} />
            </div>
            <div>
              <p className="text-base font-semibold text-slate-900">EMS Portal</p>
              <p className="text-xs text-slate-500">Employee Hub</p>
            </div>
          </div>
          <button
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-sm text-slate-600">
          <p className="font-semibold text-slate-900">Welcome back</p>
          <p className="mt-1">Admin • {pathname.replace('/', '') || 'dashboard'}</p>
        </div>

        <nav className="mt-6 space-y-1.5">
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive = pathname === path;

            return (
              <NavLink
                key={path}
                to={path}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-600/20'
                    : 'text-slate-600 hover:bg-sky-50 hover:text-sky-700'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <Icon size={18} />
                <span>{label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl border border-sky-100 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-900">Need a quick update?</p>
          <p className="mt-1 text-xs text-slate-500">Review team attendance and leave requests from one place.</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;