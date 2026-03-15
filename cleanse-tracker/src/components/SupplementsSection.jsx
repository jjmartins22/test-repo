const SUPPLEMENTS = [
  { key: 'turmeric', label: 'Turmeric + Black Pepper', emoji: '🌿' },
  { key: 'ginger', label: 'Ginger', emoji: '🫚' },
  { key: 'fishOil', label: 'Fish Oil / Omega-3', emoji: '🐟' },
  { key: 'boneBroth', label: 'Bone Broth', emoji: '🍲' },
  { key: 'tartCherry', label: 'Tart Cherry Juice', emoji: '🍒' },
  { key: 'collagen', label: 'Collagen Peptides', emoji: '💊' },
];

export default function SupplementsSection({ data, onChange }) {
  const checkedCount = Object.values(data).filter(Boolean).length;

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-purple-400 font-semibold text-sm uppercase tracking-wide">
          Anti-Inflammatory Stack
        </h2>
        <span className="text-xs text-gray-400">{checkedCount}/{SUPPLEMENTS.length}</span>
      </div>
      <div className="space-y-2">
        {SUPPLEMENTS.map(({ key, label, emoji }) => (
          <button
            key={key}
            onClick={() => onChange({ ...data, [key]: !data[key] })}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg border transition-all ${
              data[key]
                ? 'bg-purple-900/30 border-purple-600 text-purple-200'
                : 'bg-gray-700 border-gray-600 text-gray-400 hover:border-gray-500'
            }`}
          >
            <span className="text-base">{emoji}</span>
            <span className="flex-1 text-sm text-left">{label}</span>
            <span className={`text-sm font-bold ${data[key] ? 'text-purple-300' : 'text-gray-600'}`}>
              {data[key] ? '✓' : '○'}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
