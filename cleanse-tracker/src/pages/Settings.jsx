import { useState } from 'react';
import { exportData, saveProfile } from '../utils/storage';

export default function Settings({ profile, onUpdateProfile, onReset }) {
  const [form, setForm] = useState({ ...profile });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onUpdateProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cleanse-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  return (
    <div className="px-4 pb-24 space-y-4 mt-4">
      <h1 className="text-xl font-bold text-white">Settings</h1>

      <div className="bg-gray-800 rounded-xl p-4 space-y-3">
        <h3 className="text-teal-400 text-sm font-semibold uppercase tracking-wide">Profile</h3>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 focus:border-teal-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Starting Weight (lbs)</label>
            <input
              type="number"
              value={form.startingWeight}
              onChange={(e) => update('startingWeight', e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 focus:border-teal-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Protein Target (g/day)</label>
            <input
              type="number"
              value={form.proteinTarget}
              onChange={(e) => update('proteinTarget', e.target.value)}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 focus:border-teal-500"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Protocol Goal</label>
          <textarea
            value={form.goal}
            onChange={(e) => update('goal', e.target.value)}
            rows={2}
            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 resize-none focus:border-teal-500"
          />
        </div>

        <button
          onClick={handleSave}
          className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-colors ${
            saved ? 'bg-green-700 text-white' : 'bg-teal-700 hover:bg-teal-600 text-white'
          }`}
        >
          {saved ? '✓ Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="bg-gray-800 rounded-xl p-4 space-y-3">
        <h3 className="text-blue-400 text-sm font-semibold uppercase tracking-wide">Data</h3>

        <button
          onClick={handleExport}
          className="w-full bg-blue-800 hover:bg-blue-700 text-white py-2.5 rounded-xl text-sm font-medium transition-colors"
        >
          📥 Export Data as JSON
        </button>

        <div className="border-t border-gray-700 pt-3">
          <p className="text-xs text-gray-500 mb-2">
            All data is stored locally on your device. Clearing data cannot be undone.
          </p>
          <button
            onClick={() => {
              if (confirm('Are you sure you want to reset ALL data? This cannot be undone.')) {
                onReset();
              }
            }}
            className="w-full bg-red-900/40 hover:bg-red-900/60 text-red-400 border border-red-800 py-2.5 rounded-xl text-sm font-medium transition-colors"
          >
            ⚠️ Reset All Data
          </button>
        </div>
      </div>

      <div className="bg-gray-800 rounded-xl p-4">
        <h3 className="text-gray-400 text-sm font-semibold uppercase tracking-wide mb-2">About</h3>
        <p className="text-xs text-gray-500">
          14-Day Anti-Inflammation Cleanse Tracker v1.0<br />
          Start date: {new Date(profile.startDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
      </div>
    </div>
  );
}
