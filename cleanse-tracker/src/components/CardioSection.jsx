const CARDIO_TYPES = ['LISS', 'HIIT', 'Rest'];

export default function CardioSection({ data, onChange }) {
  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <h2 className="text-teal-400 font-semibold text-sm uppercase tracking-wide mb-3">Cardio</h2>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-gray-400 mb-1.5 block">Type</label>
          <div className="flex gap-2">
            {CARDIO_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => onChange({ ...data, type })}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  data.type === type
                    ? 'bg-teal-700 text-white'
                    : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {data.type !== 'Rest' && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Duration (min)</label>
                <input
                  type="number"
                  value={data.duration}
                  onChange={(e) => onChange({ ...data, duration: e.target.value })}
                  placeholder="30"
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 focus:border-teal-500"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">HR Zone (optional)</label>
                <input
                  type="text"
                  value={data.hrZone}
                  onChange={(e) => onChange({ ...data, hrZone: e.target.value })}
                  placeholder="Zone 2"
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 focus:border-teal-500"
                />
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Notes</label>
              <input
                type="text"
                value={data.notes}
                onChange={(e) => onChange({ ...data, notes: e.target.value })}
                placeholder="How it went..."
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 focus:border-teal-500"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
