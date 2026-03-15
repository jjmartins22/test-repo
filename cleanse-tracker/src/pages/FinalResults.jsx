import { useState } from 'react';
import { getAllDays, addDays, formatDate, getDayData, saveDayData } from '../utils/storage';

const WELLNESS_KEYS = [
  { key: 'energy', label: 'Energy', higherIsBetter: true },
  { key: 'jointPain', label: 'Joint Pain', higherIsBetter: false },
  { key: 'bloating', label: 'Bloating', higherIsBetter: false },
  { key: 'sleepQuality', label: 'Sleep Quality', higherIsBetter: true },
  { key: 'mood', label: 'Mood', higherIsBetter: true },
];

export default function FinalResults({ profile }) {
  const start = new Date(profile.startDate);
  const allDays = getAllDays();

  const [extras, setExtras] = useState(() => {
    const stored = localStorage.getItem('cleanse_final_extras');
    return stored ? JSON.parse(stored) : {
      keepNotes: '',
      reintroduceNotes: '',
      reintroductions: [],
    };
  });
  const [newReintro, setNewReintro] = useState({ food: '', date: formatDate(new Date()), reaction: '' });

  const saveExtras = (updated) => {
    setExtras(updated);
    localStorage.setItem('cleanse_final_extras', JSON.stringify(updated));
  };

  // Calculate before (days 1-3 avg) vs after (days 12-14 avg)
  const calcAvg = (dayIndices, wellnessKey) => {
    const vals = dayIndices
      .map((i) => {
        const date = formatDate(addDays(start, i));
        const day = allDays[date];
        return day?.wellness?.[wellnessKey];
      })
      .filter((v) => v !== undefined && v !== null);
    return vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : null;
  };

  const beforeIndices = [0, 1, 2];
  const afterIndices = [11, 12, 13];

  const startWeight = parseFloat(profile.startingWeight) || null;
  const endWeights = afterIndices
    .map((i) => allDays[formatDate(addDays(start, i))]?.weight)
    .filter(Boolean)
    .map(parseFloat);
  const endWeight = endWeights.length ? (endWeights.reduce((a, b) => a + b, 0) / endWeights.length).toFixed(1) : null;

  const addReintro = () => {
    if (!newReintro.food.trim()) return;
    const updated = {
      ...extras,
      reintroductions: [...extras.reintroductions, { ...newReintro, id: Date.now() }],
    };
    saveExtras(updated);
    setNewReintro({ food: '', date: formatDate(new Date()), reaction: '' });
  };

  const removeReintro = (id) => {
    saveExtras({ ...extras, reintroductions: extras.reintroductions.filter((r) => r.id !== id) });
  };

  return (
    <div className="px-4 pb-24 space-y-4 mt-4">
      <div className="text-center py-4">
        <div className="text-4xl mb-2">🎉</div>
        <h1 className="text-2xl font-bold text-white">14-Day Results</h1>
        <p className="text-gray-400 text-sm">You completed the cleanse protocol!</p>
      </div>

      {/* Before vs After */}
      <div className="bg-gray-800 rounded-xl p-4">
        <h3 className="text-teal-400 text-sm font-semibold uppercase tracking-wide mb-3">
          Before vs. After
        </h3>

        {/* Weight */}
        {(startWeight || endWeight) && (
          <div className="flex items-center justify-between py-2 border-b border-gray-700">
            <span className="text-sm text-gray-300">Weight</span>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-gray-400">{startWeight ? `${startWeight} lbs` : '—'}</span>
              <span className="text-gray-600">→</span>
              <span className="text-white font-medium">{endWeight ? `${endWeight} lbs` : '—'}</span>
              {startWeight && endWeight && (() => {
                const diff = parseFloat(endWeight) - startWeight;
                return (
                  <span className={`font-bold ${diff < 0 ? 'text-green-400' : diff > 0 ? 'text-red-400' : 'text-gray-400'}`}>
                    {diff > 0 ? '▲' : '▼'} {Math.abs(diff).toFixed(1)}
                  </span>
                );
              })()}
            </div>
          </div>
        )}

        {WELLNESS_KEYS.map(({ key, label, higherIsBetter }) => {
          const before = calcAvg(beforeIndices, key);
          const after = calcAvg(afterIndices, key);
          const diff = before && after ? (parseFloat(after) - parseFloat(before)).toFixed(1) : null;
          const improved = diff !== null && (higherIsBetter ? parseFloat(diff) > 0 : parseFloat(diff) < 0);
          const worsened = diff !== null && (higherIsBetter ? parseFloat(diff) < 0 : parseFloat(diff) > 0);

          return (
            <div key={key} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-0">
              <span className="text-sm text-gray-300">{label}</span>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-400">{before || '—'}</span>
                <span className="text-gray-600">→</span>
                <span className="text-white font-medium">{after || '—'}</span>
                {diff !== null && (
                  <span className={`font-bold ${improved ? 'text-green-400' : worsened ? 'text-red-400' : 'text-gray-400'}`}>
                    {parseFloat(diff) > 0 ? '▲' : '▼'} {Math.abs(diff)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Protocol goal */}
      {profile.goal && (
        <div className="bg-gray-800 rounded-xl p-4">
          <h3 className="text-teal-400 text-sm font-semibold uppercase tracking-wide mb-1">Your Goal</h3>
          <p className="text-gray-200 text-sm italic">"{profile.goal}"</p>
        </div>
      )}

      {/* What to keep */}
      <div className="bg-gray-800 rounded-xl p-4">
        <h3 className="text-green-400 text-sm font-semibold uppercase tracking-wide mb-2">
          What to Keep
        </h3>
        <textarea
          value={extras.keepNotes}
          onChange={(e) => saveExtras({ ...extras, keepNotes: e.target.value })}
          placeholder="Habits, foods, and practices to continue after the cleanse..."
          rows={3}
          className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 resize-none focus:border-green-500"
        />
      </div>

      {/* What to reintroduce */}
      <div className="bg-gray-800 rounded-xl p-4">
        <h3 className="text-orange-400 text-sm font-semibold uppercase tracking-wide mb-2">
          What to Reintroduce
        </h3>
        <textarea
          value={extras.reintroduceNotes}
          onChange={(e) => saveExtras({ ...extras, reintroduceNotes: e.target.value })}
          placeholder="Foods to reintroduce carefully and observe your reaction..."
          rows={3}
          className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 resize-none focus:border-orange-500"
        />
      </div>

      {/* Reintroduction tracker */}
      <div className="bg-gray-800 rounded-xl p-4">
        <h3 className="text-purple-400 text-sm font-semibold uppercase tracking-wide mb-3">
          Reintroduction Tracker
        </h3>

        <div className="space-y-2 mb-3">
          {extras.reintroductions.map((r) => (
            <div key={r.id} className="bg-gray-700 rounded-lg p-3">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-sm font-medium text-white">{r.food}</div>
                  <div className="text-xs text-gray-400">{r.date}</div>
                  {r.reaction && <div className="text-xs text-gray-300 mt-1">{r.reaction}</div>}
                </div>
                <button
                  onClick={() => removeReintro(r.id)}
                  className="text-gray-600 hover:text-red-400 text-xs ml-2"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <input
            type="text"
            value={newReintro.food}
            onChange={(e) => setNewReintro((n) => ({ ...n, food: e.target.value }))}
            placeholder="Food category (e.g. Dairy, Gluten)"
            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:border-purple-500"
          />
          <input
            type="date"
            value={newReintro.date}
            onChange={(e) => setNewReintro((n) => ({ ...n, date: e.target.value }))}
            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 focus:border-purple-500"
          />
          <textarea
            value={newReintro.reaction}
            onChange={(e) => setNewReintro((n) => ({ ...n, reaction: e.target.value }))}
            placeholder="How did you feel? Any reactions?"
            rows={2}
            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 resize-none focus:border-purple-500"
          />
          <button
            onClick={addReintro}
            className="w-full bg-purple-700 hover:bg-purple-600 text-white py-2 rounded-lg text-sm font-medium transition-colors"
          >
            + Log Reintroduction
          </button>
        </div>
      </div>
    </div>
  );
}
