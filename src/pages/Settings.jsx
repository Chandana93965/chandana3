import React, { useState } from 'react';
import { FiSettings, FiBell, FiLock, FiSave, FiCheck } from 'react-icons/fi';

const defaultSettings = {
  name: '',
  emailNotifications: true,
  pushNotifications: true,
  weeklyReport: true
};

const Settings = () => {
  const [tab, setTab] = useState('general');
  const [saved, setSaved] = useState(false);

  const [data, setData] = useState(() => {
    try {
      const savedSettings = localStorage.getItem('appSettings');
      return savedSettings ? { ...defaultSettings, ...JSON.parse(savedSettings) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const update = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const save = (e) => {
    e.preventDefault();
    localStorage.setItem('appSettings', JSON.stringify(data));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    ['general', 'General', FiSettings],
    ['notifications', 'Notifications', FiBell],
    ['privacy', 'Privacy', FiLock]
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 mt-1">Manage your account preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
        <div className="rounded-2xl bg-slate-900/80 border border-slate-700/60 p-3 h-fit">
          {tabs.map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-left font-semibold ${
                tab === id
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>

        <form
          onSubmit={save}
          className="rounded-2xl bg-slate-900/80 border border-slate-700/60 overflow-hidden"
        >
          {tab === 'general' && (
            <div className="p-6 space-y-5">
              <h2 className="text-lg font-bold text-white">General Settings</h2>

              <label className="block">
                <span className="text-sm text-slate-300">Display Name</span>
                <input
                  value={data.name}
                  onChange={(e) => update('name', e.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-violet-500"
                  placeholder="Enter your name"
                />
              </label>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">Notifications</h2>

              {[
                ['emailNotifications', 'Email notifications'],
                ['pushNotifications', 'Push notifications'],
                ['weeklyReport', 'Weekly report']
              ].map(([key, label]) => (
                <label
                  key={key}
                  className="flex justify-between items-center p-4 rounded-xl bg-slate-950/60 border border-slate-800 text-white"
                >
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={data[key]}
                    onChange={(e) => update(key, e.target.checked)}
                    className="w-5 h-5 accent-violet-600"
                  />
                </label>
              ))}
            </div>
          )}

          {tab === 'privacy' && (
            <div className="p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">Privacy & Security</h2>
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-slate-300">
                Change your password from the Profile page. Account preferences are stored
                locally in your browser for this frontend project.
              </div>
            </div>
          )}

          <div className="border-t border-slate-700/50 p-5 flex justify-end items-center gap-3">
            {saved && (
              <span className="text-emerald-400 flex items-center gap-2">
                <FiCheck /> Saved
              </span>
            )}

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-semibold flex gap-2 items-center"
            >
              <FiSave /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
