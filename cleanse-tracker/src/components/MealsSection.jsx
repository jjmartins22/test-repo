import { useState } from 'react';
import { getTotalProtein, getProteinColor } from '../utils/storage';

const MEAL_LABELS = [
  { key: 'breakfast', label: 'Meal 1 / Breakfast', icon: '🌅' },
  { key: 'postWorkout', label: 'Post-Workout Shake', icon: '💪' },
  { key: 'lunch', label: 'Meal 2 / Lunch', icon: '☀️' },
  { key: 'dinner', label: 'Meal 3 / Dinner', icon: '🌙' },
  { key: 'snacks', label: 'Snacks', icon: '🥜' },
];

export default function MealsSection({ data, onChange, proteinTarget, onCopyMeal, todayDate, selectedDate }) {
  const [expanded, setExpanded] = useState({});
  const total = getTotalProtein(data);
  const colorClass = getProteinColor(total, proteinTarget);
  const pct = Math.min(100, Math.round((total / proteinTarget) * 100));

  const toggle = (key) => setExpanded((e) => ({ ...e, [key]: !e[key] }));

  const updateMeal = (key, field, value) => {
    onChange({ ...data, [key]: { ...data[key], [field]: value } });
  };

  const barColor = pct >= 100 ? 'bg-green-500' : pct >= 80 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-teal-400 font-semibold text-sm uppercase tracking-wide">Meals & Protein</h2>
          <span className={`text-lg font-bold ${colorClass}`}>
            {total}g / {proteinTarget}g
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${barColor}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className={`text-right text-xs mt-0.5 ${colorClass}`}>{pct}% of target</div>
      </div>

      <div className="space-y-2">
        {MEAL_LABELS.map(({ key, label, icon }) => {
          const meal = data[key];
          const mealProtein = parseFloat(meal.protein) || 0;
          const isExpanded = expanded[key];

          return (
            <div key={key} className="bg-gray-750 border border-gray-700 rounded-lg overflow-hidden" style={{ background: '#1f2937' }}>
              <button
                onClick={() => toggle(key)}
                className="w-full flex items-center justify-between px-3 py-2.5 text-left"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">{icon}</span>
                  <span className="text-sm font-medium text-gray-200">{label}</span>
                </div>
                <div className="flex items-center gap-2">
                  {mealProtein > 0 && (
                    <span className="text-xs text-teal-400 font-medium">{mealProtein}g</span>
                  )}
                  {meal.description && (
                    <span className="text-xs text-gray-500 max-w-[80px] truncate">{meal.description}</span>
                  )}
                  <span className="text-gray-500 text-xs">{isExpanded ? '▲' : '▼'}</span>
                </div>
              </button>

              {isExpanded && (
                <div className="px-3 pb-3 space-y-2 border-t border-gray-700 pt-2">
                  <textarea
                    value={meal.description}
                    onChange={(e) => updateMeal(key, 'description', e.target.value)}
                    placeholder="What did you eat?"
                    rows={2}
                    className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 resize-none focus:border-teal-500"
                  />
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-gray-400 whitespace-nowrap">Protein (g):</label>
                    <input
                      type="number"
                      value={meal.protein}
                      onChange={(e) => updateMeal(key, 'protein', e.target.value)}
                      placeholder="0"
                      className="w-20 bg-gray-900 border border-gray-600 rounded-lg px-2 py-1 text-sm text-gray-200 focus:border-teal-500"
                    />
                    {selectedDate !== todayDate && meal.description && (
                      <button
                        onClick={() => onCopyMeal(key, meal)}
                        className="ml-auto text-xs text-teal-400 border border-teal-700 rounded px-2 py-1 hover:bg-teal-900/30"
                      >
                        Copy to Today
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
