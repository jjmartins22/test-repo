const SCORES = [
  { key: 'energy', label: 'Energy', color: '#f59e0b' },
  { key: 'jointPain', label: 'Joint Pain', color: '#ef4444' },
  { key: 'bloating', label: 'Bloating', color: '#8b5cf6' },
  { key: 'sleepQuality', label: 'Sleep Quality', color: '#3b82f6' },
  { key: 'mood', label: 'Mood', color: '#10b981' },
];

export default function WellnessSection({ data, onChange }) {
  const update = (key, value) => onChange({ ...data, [key]: value });

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <h2 className="text-yellow-400 font-semibold text-sm uppercase tracking-wide mb-3">
        Daily Wellness Scores
      </h2>
      <div className="space-y-3">
        {SCORES.map(({ key, label, color }) => (
          <div key={key}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-gray-300">{label}</span>
              <span className="font-bold" style={{ color }}>{data[key]}/10</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={data[key]}
              onChange={(e) => update(key, parseInt(e.target.value))}
              className="w-full"
              style={{
                background: `linear-gradient(to right, ${color} ${(data[key] - 1) * 11.1}%, #374151 ${(data[key] - 1) * 11.1}%)`,
              }}
            />
          </div>
        ))}
        <div>
          <label className="text-xs text-gray-400 mb-1 block">Cravings Notes</label>
          <input
            type="text"
            value={data.cravingsNotes}
            onChange={(e) => update('cravingsNotes', e.target.value)}
            placeholder="Any cravings today?"
            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:border-yellow-500"
          />
        </div>
      </div>
    </div>
  );
}
