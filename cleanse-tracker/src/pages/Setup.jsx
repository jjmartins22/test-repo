import { useState } from 'react';
import { formatDate } from '../utils/storage';

export default function Setup({ onComplete }) {
  const today = formatDate(new Date());
  const [form, setForm] = useState({
    name: '',
    startDate: today,
    startingWeight: '',
    proteinTarget: '',
    goal: '',
  });
  const [errors, setErrors] = useState({});

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.startDate) errs.startDate = 'Required';
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    const proteinTarget = form.proteinTarget
      ? parseInt(form.proteinTarget)
      : form.startingWeight
      ? parseInt(form.startingWeight)
      : 150;
    onComplete({ ...form, proteinTarget });
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-start justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🌿</div>
          <h1 className="text-2xl font-bold text-white">14-Day Cleanse Tracker</h1>
          <p className="text-gray-400 text-sm mt-1">Anti-Inflammation Protocol</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-teal-400 font-semibold text-base mb-2">Your Profile</h2>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Your Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Enter your name"
              className={`w-full bg-gray-900 border rounded-lg px-3 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-teal-500 ${
                errors.name ? 'border-red-500' : 'border-gray-600'
              }`}
            />
            {errors.name && <p className="text-red-400 text-xs mt-0.5">{errors.name}</p>}
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Protocol Start Date *</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => update('startDate', e.target.value)}
              className={`w-full bg-gray-900 border rounded-lg px-3 py-2.5 text-sm text-gray-200 focus:border-teal-500 ${
                errors.startDate ? 'border-red-500' : 'border-gray-600'
              }`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Starting Weight (lbs)</label>
              <input
                type="number"
                value={form.startingWeight}
                onChange={(e) => update('startingWeight', e.target.value)}
                placeholder="185"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Daily Protein Target (g)</label>
              <input
                type="number"
                value={form.proteinTarget}
                onChange={(e) => update('proteinTarget', e.target.value)}
                placeholder={form.startingWeight || '185'}
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:border-teal-500"
              />
              <p className="text-xs text-gray-500 mt-0.5">Default: 1g/lb bodyweight</p>
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">Protocol Goal (optional)</label>
            <textarea
              value={form.goal}
              onChange={(e) => update('goal', e.target.value)}
              placeholder="e.g. reduce joint pain, improve energy levels..."
              rows={2}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 resize-none focus:border-teal-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-teal-700 hover:bg-teal-600 text-white font-semibold py-3 rounded-xl transition-colors mt-2"
          >
            Start My Cleanse →
          </button>
        </form>

        <p className="text-center text-xs text-gray-600 mt-4">
          All data stored locally on your device
        </p>
      </div>
    </div>
  );
}
