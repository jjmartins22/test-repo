import { isFullyCompliant } from '../utils/storage';

const ITEMS = [
  { key: 'noDairy', label: 'No Dairy' },
  { key: 'noGluten', label: 'No Gluten' },
  { key: 'noAddedSugar', label: 'No Added Sugar' },
  { key: 'noSeedOils', label: 'No Seed Oils' },
];

export default function EliminationSection({ data, onChange }) {
  const compliant = isFullyCompliant(data);

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-orange-400 font-semibold text-sm uppercase tracking-wide">
          Elimination Compliance
        </h2>
        {compliant && (
          <span className="bg-green-700 text-white text-xs px-2 py-0.5 rounded-full font-bold">
            ✓ 100% Compliant
          </span>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {ITEMS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => onChange({ ...data, [key]: !data[key] })}
            className={`flex items-center justify-between px-3 py-2.5 rounded-lg border transition-all ${
              data[key]
                ? 'bg-green-900/40 border-green-600 text-green-300'
                : 'bg-red-900/20 border-red-800 text-red-400'
            }`}
          >
            <span className="text-sm font-medium">{label}</span>
            <span className="text-lg">{data[key] ? '✓' : '✗'}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
