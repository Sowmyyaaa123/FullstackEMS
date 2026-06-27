import {
  Users,
  CalendarCheck,
  ShieldCheck,
  WalletCards,
} from "lucide-react";

const LoginLeftSide = () => {
  return (
    <div className="hidden md:flex w-1/2 relative overflow-hidden bg-gradient-to-br from-sky-50 via-sky-100 to-blue-200 border-r border-sky-200">

      {/* Background Decorations */}

      {/* Top Left Glow */}
      <div className="absolute -top-32 -left-20 w-80 h-80 rounded-full bg-sky-300/40 blur-[120px]"></div>

      {/* Center Soft Glow */}
      <div className="absolute top-[58%] left-[38%] w-44 h-44 rounded-full bg-sky-200/20 blur-[90px]"></div>

      {/* Bottom Right Soft Glow */}
      <div className="absolute bottom-[-180px] right-[-180px] w-[520px] h-[520px] rounded-full bg-sky-300/15 blur-[170px]"></div>

      {/* Top Right Circle */}
      <div className="absolute top-14 right-14 w-36 h-36 rounded-full border border-white/25"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full w-full px-16 lg:px-20">

        {/* Logo */}
        <div className="mb-10">
          <div className="w-16 h-16 rounded-2xl bg-white shadow-xl border border-sky-100 flex items-center justify-center">
            <Users className="w-8 h-8 text-sky-600" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-sky-900">
          Employee
          <br />
          Management System
        </h1>

        {/* Accent */}
        <div className="mt-6 h-1 w-20 rounded-full bg-blue-500"></div>

        {/* Description */}
        <p className="mt-8 text-lg text-slate-700 leading-8 max-w-md">
          Simplify HR operations with a modern platform for attendance,
          payroll, employee records, and leave management—all in one
          secure and efficient workspace.
        </p>

        {/* Features */}
        <div className="mt-14 space-y-5">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white shadow-lg border border-sky-100 flex items-center justify-center">
              <CalendarCheck className="w-5 h-5 text-sky-600" />
            </div>

            <div>
              <h3 className="font-semibold text-slate-800">
                Attendance Tracking
              </h3>
              <p className="text-sm text-slate-500">
                Monitor employee attendance with ease.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white shadow-lg border border-sky-100 flex items-center justify-center">
              <WalletCards className="w-5 h-5 text-sky-600" />
            </div>

            <div>
              <h3 className="font-semibold text-slate-800">
                Payroll Management
              </h3>
              <p className="text-sm text-slate-500">
                Automate salaries quickly and accurately.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white shadow-lg border border-sky-100 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-sky-600" />
            </div>

            <div>
              <h3 className="font-semibold text-slate-800">
                Secure Employee Records
              </h3>
              <p className="text-sm text-slate-500">
                Keep employee data safe with enterprise-grade security.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default LoginLeftSide;