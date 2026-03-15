const MUSCLE_GROUPS = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Full Body', 'Rest Day'];

export default function TrainingSection({ data, onChange }) {
  const toggle = (group) => {
    const current = data.muscleGroups || [];
    if (group === 'Rest Day') {
      onChange({ ...data, muscleGroups: current.includes('Rest Day') ? [] : ['Rest Day'] });
      return;
    }
    const filtered = current.filter((g) => g !== 'Rest Day');
    onChange({
      ...data,
      muscleGroups: filtered.includes(group)
        ? filtered.filter((g) => g !== group)
        : [...filtered, group],
    });
  };

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <h2 className="text-green-400 font-semibold text-sm uppercase tracking-wide mb-3">
        Training Log
      </h2>

      <div className="space-y-3">
        <div>
          <label className="text-xs text-gray-400 mb-1.5 block">Muscle Groups</label>
          <div className="flex flex-wrap gap-1.5">
            {MUSCLE_GROUPS.map((group) => {
              const selected = data.muscleGroups?.includes(group);
              return (
                <button
                  key={group}
                  onClick={() => toggle(group)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                    selected
                      ? group === 'Rest Day'
                        ? 'bg-gray-600 text-white'
                        : 'bg-green-700 text-white'
                      : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="text-xs text-gray-400 mb-1 block">Key Lifts</label>
          <input
            type="text"
            value={data.keyLifts}
            onChange={(e) => onChange({ ...data, keyLifts: e.target.value })}
            placeholder="e.g. Squat 225x5, Bench 185x5"
            className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:border-green-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Duration (min)</label>
            <input
              type="number"
              value={data.duration}
              onChange={(e) => onChange({ ...data, duration: e.target.value })}
              placeholder="60"
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 focus:border-green-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">RPE: {data.rpe}/10</label>
            <input
              type="range"
              min={1}
              max={10}
              value={data.rpe}
              onChange={(e) => onChange({ ...data, rpe: parseInt(e.target.value) })}
              className="w-full mt-1"
              style={{ background: `linear-gradient(to right, #2d6a4f ${(data.rpe - 1) * 11.1}%, #374151 ${(data.rpe - 1) * 11.1}%)` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
