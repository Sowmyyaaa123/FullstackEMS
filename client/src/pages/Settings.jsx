import { useState } from 'react';
import { Bell, Lock, Palette, ShieldCheck, Sun, UserCircle2 } from 'lucide-react';

const Settings = () => {
  const [profile, setProfile] = useState({
    companyName: 'Northstar HR',
    adminName: 'Alicia Brooks',
    email: 'alicia@northstar.com',
    phone: '+1 555 0148',
  });

  const [darkMode, setDarkMode] = useState(false);
  const [themeColor, setThemeColor] = useState('sky');
  const [notifications, setNotifications] = useState({
    email: true,
    attendance: true,
    leave: true,
  });
  const [security, setSecurity] = useState({
    twoFactor: false,
  });

  const themeOptions = [
    { value: 'sky', label: 'Sky Blue' },
    { value: 'violet', label: 'Violet' },
    { value: 'emerald', label: 'Emerald' },
  ];

  const handleProfileChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleNotificationToggle = (field) => {
    setNotifications((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSecurityToggle = (field) => {
    setSecurity((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-sky-600">Settings</p>
        <h1 className="page-title">Admin settings</h1>
        <p className="page-subtitle">Manage your organization profile, preferences, and security options.</p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <section className="card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-sky-100 p-2 text-sky-700">
                <UserCircle2 size={18} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Profile Settings</h2>
                <p className="text-sm text-slate-500">Update your organization's basic details.</p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="text-sm text-slate-600">
                <span className="mb-2 block font-medium">Company Name</span>
                <input value={profile.companyName} onChange={(event) => handleProfileChange('companyName', event.target.value)} />
              </label>
              <label className="text-sm text-slate-600">
                <span className="mb-2 block font-medium">Admin Name</span>
                <input value={profile.adminName} onChange={(event) => handleProfileChange('adminName', event.target.value)} />
              </label>
              <label className="text-sm text-slate-600">
                <span className="mb-2 block font-medium">Email</span>
                <input value={profile.email} onChange={(event) => handleProfileChange('email', event.target.value)} />
              </label>
              <label className="text-sm text-slate-600">
                <span className="mb-2 block font-medium">Phone</span>
                <input value={profile.phone} onChange={(event) => handleProfileChange('phone', event.target.value)} />
              </label>
            </div>
          </section>

          <section className="card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-violet-100 p-2 text-violet-700">
                <Palette size={18} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Appearance</h2>
                <p className="text-sm text-slate-500">Adjust the visual experience of the admin panel.</p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <label className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                <div>
                  <p className="font-medium text-slate-800">Dark Mode</p>
                  <p className="text-sm text-slate-500">UI preview only</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDarkMode((prev) => !prev)}
                  className={`relative h-6 w-11 rounded-full transition ${darkMode ? 'bg-sky-600' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${darkMode ? 'left-6' : 'left-1'}`} />
                </button>
              </label>

              <div>
                <p className="mb-2 text-sm font-medium text-slate-700">Theme Color</p>
                <div className="flex flex-wrap gap-3">
                  {themeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setThemeColor(option.value)}
                      className={`rounded-full border px-3 py-2 text-sm transition ${themeColor === option.value ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-200 text-slate-600'}`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-amber-100 p-2 text-amber-700">
                <Bell size={18} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Notifications</h2>
                <p className="text-sm text-slate-500">Choose what alerts you want to receive.</p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {[
                { key: 'email', label: 'Email Notifications' },
                { key: 'attendance', label: 'Attendance Alerts' },
                { key: 'leave', label: 'Leave Request Alerts' },
              ].map((item) => (
                <label key={item.key} className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                  <span className="font-medium text-slate-800">{item.label}</span>
                  <button
                    type="button"
                    onClick={() => handleNotificationToggle(item.key)}
                    className={`relative h-6 w-11 rounded-full transition ${notifications[item.key] ? 'bg-sky-600' : 'bg-slate-200'}`}
                  >
                    <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${notifications[item.key] ? 'left-6' : 'left-1'}`} />
                  </button>
                </label>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-emerald-100 p-2 text-emerald-700">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">Security</h2>
                <p className="text-sm text-slate-500">Protect your admin account and account access.</p>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <button className="flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left text-sm font-medium text-slate-700">
                <span className="flex items-center gap-2">
                  <Lock size={16} />
                  Change Password
                </span>
                <span className="text-slate-400">›</span>
              </button>

              <label className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                <div>
                  <p className="font-medium text-slate-800">Two-Factor Authentication</p>
                  <p className="text-sm text-slate-500">UI toggle only</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSecurityToggle('twoFactor')}
                  className={`relative h-6 w-11 rounded-full transition ${security.twoFactor ? 'bg-sky-600' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${security.twoFactor ? 'left-6' : 'left-1'}`} />
                </button>
              </label>
            </div>
          </section>
        </div>
      </div>

      <div className="flex justify-end">
        <button className="btn-primary flex items-center gap-2">
          <Sun size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default Settings;