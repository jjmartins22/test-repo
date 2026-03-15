const TOTAL_CUPS = 16; // 16 x 8oz = 128oz = 1 gallon

export default function HydrationSection({ data, onChange }) {
  const cups = data.cups || 0;
  const oz = cups * 8;
  const pct = Math.round((cups / TOTAL_CUPS) * 100);

  const toggle = (idx) => {
    // If clicking a cup that's already the last filled, reduce; otherwise fill up to that index
    if (idx < cups) {
      onChange({ ...data, cups: idx });
    } else {
      onChange({ ...data, cups: idx + 1 });
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-blue-400 font-semibold text-sm uppercase tracking-wide">Hydration</h2>
        <span className="text-sm font-bold text-blue-300">
          {oz}oz / 128oz
        </span>
      </div>

      <div className="grid grid-cols-8 gap-1.5 mb-3">
        {Array.from({ length: TOTAL_CUPS }, (_, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            className={`aspect-square rounded-full border-2 flex items-center justify-center text-xs transition-all ${
              i < cups
                ? 'bg-blue-500 border-blue-400 text-white'
                : 'bg-gray-700 border-gray-600 text-gray-500 hover:border-blue-600'
            }`}
          >
            💧
          </button>
        ))}
      </div>

      <div className="w-full bg-gray-700 rounded-full h-2">
        <div
          className="h-2 rounded-full bg-blue-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>0 oz</span>
        <span className={pct >= 100 ? 'text-green-400 font-bold' : 'text-gray-400'}>
          {pct >= 100 ? '🎯 Goal reached!' : `${pct}% of daily goal`}
        </span>
        <span>128 oz</span>
      </div>
    </div>
  );
}
