import LoginLeftSide from "../components/LoginLeftSide";
import {
  ArrowRight,
  ShieldCheck,
  Users,
  User,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const LoginLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">

      {/* Left Section */}
      <LoginLeftSide />

      {/* Right Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-14 relative overflow-hidden">

        {/* Background */}
        <div className="absolute top-10 right-10 h-72 w-72 rounded-full bg-sky-100 blur-3xl opacity-70"></div>
        <div className="absolute bottom-0 left-10 h-60 w-60 rounded-full bg-cyan-100 blur-3xl opacity-60"></div>

        <div className="relative z-10 w-full max-w-lg">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-100 border border-sky-200 text-sky-700 text-sm font-medium">
            <ShieldCheck size={16} />
            Secure Login
          </div>

          {/* Heading */}
          <div className="mt-6">
            <h2 className="text-4xl font-bold text-slate-900">
              Choose Your Portal
            </h2>

            <p className="mt-3 text-slate-600 leading-7">
              Select your portal to securely access the Employee
              Management System.
            </p>
          </div>

          {/* Cards */}
          <div className="mt-10 space-y-5">

            {/* Admin Card */}
            <button
              onClick={() => navigate("/login/admin")}
              className="group w-full bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl hover:border-sky-300 transition-all duration-300 p-6 text-left"
            >
              <div className="flex items-center justify-between">

                <div className="flex gap-5">

                  <div className="h-14 w-14 rounded-2xl bg-sky-100 flex items-center justify-center">
                    <Users className="text-sky-600" size={28} />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      Administrator Portal
                    </h3>

                    <p className="text-slate-500 mt-1">
                      Manage employees, payroll, attendance,
                      departments and settings.
                    </p>
                  </div>

                </div>

                <ArrowRight
                  className="text-sky-500 group-hover:translate-x-2 transition-transform"
                  size={22}
                />

              </div>
            </button>

            {/* Employee Card */}
            <button
              onClick={() => navigate("/login/employee")}
              className="group w-full bg-white rounded-3xl border border-slate-200 shadow-md hover:shadow-xl hover:border-sky-300 transition-all duration-300 p-6 text-left"
            >
              <div className="flex items-center justify-between">

                <div className="flex gap-5">

                  <div className="h-14 w-14 rounded-2xl bg-cyan-100 flex items-center justify-center">
                    <User className="text-cyan-600" size={28} />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      Employee Portal
                    </h3>

                    <p className="text-slate-500 mt-1">
                      View attendance, apply leave,
                      download payslips and update profile.
                    </p>
                  </div>

                </div>

                <ArrowRight
                  className="text-cyan-500 group-hover:translate-x-2 transition-transform"
                  size={22}
                />

              </div>
            </button>

          </div>

          {/* Footer */}
          <div className="mt-10 text-center">
            <p className="text-sm text-slate-500">
              Having trouble signing in?
            </p>

            <button className="mt-2 text-sky-600 font-semibold hover:text-sky-700 transition">
              Contact Administrator
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};

export default LoginLanding;