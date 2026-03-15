import { getAllDays, addDays, formatDate, getTotalProtein, isFullyCompliant } from '../utils/storage';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';

export default function WeeklySummary({ profile, week }) {
  const start = new Date(profile.startDate);
  const allDays = getAllDays();

  // week = 1 (days 1-7) or 2 (days 8-14)
  const startIdx = (week - 1) * 7;
  const endIdx = startIdx + 7;

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const date = formatDate(addDays(start, startIdx + i));
    return { date, day: allDays[date], dayNum: startIdx + i + 1 };
  });

  const prevWeekDays = week === 2
    ? Array.from({ length: 7 }, (_, i) => {
        const date = formatDate(addDays(start, i));
        return { date, day: allDays[date] };
      })
    : null;

  const loggedDays = weekDays.filter((d) => d.day && d.day.wellness?.energy !== undefined);
  const compliantDays = weekDays.filter((d) => d.day && isFullyCompliant(d.day.elimination));
  const complianceRate = Math.round((compliantDays.length / 7) * 100);

  const trainingSessions = weekDays.filter(
    (d) => d.day?.training?.muscleGroups?.length > 0 && !d.day?.training?.muscleGroups?.includes('Rest Day')
  ).length;

  const cardioSessions = weekDays.filter(
    (d) => d.day?.cardio?.type !== 'Rest' && d.day?.cardio?.duration
  ).length;

  const WELLNESS_KEYS = ['energy', 'jointPain', 'bloating', 'sleepQuality', 'mood'];
  const avgWellness = {};
  WELLNESS_KEYS.forEach((key) => {
    const vals = loggedDays.map((d) => d.day.wellness[key]).filter(Boolean);
    avgWellness[key] = vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : '—';
  });

  const prevAvgWellness = {};
  if (prevWeekDays) {
    const prevLogged = prevWeekDays.filter((d) => d.day?.wellness?.energy !== undefined);
    WELLNESS_KEYS.forEach((key) => {
      const vals = prevLogged.map((d) => d.day.wellness[key]).filter(Boolean);
      prevAvgWellness[key] = vals.length ? (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1) : null;
    });
  }

  const weights = weekDays.filter((d) => d.day?.weight).map((d) => parseFloat(d.day.weight));
  const weekStartWeight = weights[0];
  const weekEndWeight = weights[weights.length - 1];
  const weightChange = weekStartWeight && weekEndWeight ? (weekEndWeight - weekStartWeight).toFixed(1) : null;

  const sparklineData = WELLNESS_KEYS.map((key) => ({
    key,
    data: weekDays.map((d, i) => ({ i, val: d.day?.wellness?.[key] })),
  }));

  const COLORS = { energy: '#f59e0b', jointPain: '#ef4444', bloating: '#8b5cf6', sleepQuality: '#3b82f6', mood: '#10b981' };
  const LABELS = { energy: 'Energy', jointPain: 'Joint Pain', bloating: 'Bloating', sleepQuality: 'Sleep', mood: 'Mood' };

  return (
    <div className="px-4 pb-24 space-y-4 mt-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">Week {week} Summary</h1>
        <span className="text-sm text-gray-400">Days {startIdx + 1}–{endIdx}</span>
      </div>

      {loggedDays.length === 0 ? (
        <div className="bg-gray-800 rounded-xl p-6 text-center text-gray-500">
          No data logged for week {week} yet.
        </div>
      ) : (
        <>
          {/* Compliance */}
          <div className="bg-gray-800 rounded-xl p-4">
            <h3 className="text-orange-400 text-sm font-semibold uppercase tracking-wide mb-2">
              Elimination Compliance
            </h3>
            <div className="flex items-center gap-3">
              <div className={`text-3xl font-bold ${complianceRate === 100 ? 'text-green-400' : complianceRate >= 80 ? 'text-yellow-400' : 'text-red-400'}`}>
                {complianceRate}%
              </div>
              <div className="text-sm text-gray-400">
                {compliantDays.length} of 7 days fully compliant
              </div>
            </div>
          </div>

          {/* Training + Cardio */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-800 rounded-xl p-4">
              <h3 className="text-green-400 text-xs font-semibold uppercase tracking-wide mb-1">Training</h3>
              <div className="text-2xl font-bold text-white">{trainingSessions}<span className="text-gray-500 text-base">/5+</span></div>
              <div className={`text-xs mt-0.5 ${trainingSessions >= 5 ? 'text-green-400' : 'text-yellow-400'}`}>
                {trainingSessions >= 5 ? 'Target met! 🎯' : `${5 - trainingSessions} more to goal`}
              </div>
            </div>
            <div className="bg-gray-800 rounded-xl p-4">
              <h3 className="text-teal-400 text-xs font-semibold uppercase tracking-wide mb-1">Cardio</h3>
              <div className="text-2xl font-bold text-white">{cardioSessions}<span className="text-gray-500 text-base">/3-4</span></div>
              <div className={`text-xs mt-0.5 ${cardioSessions >= 3 ? 'text-green-400' : 'text-yellow-400'}`}>
                {cardioSessions >= 3 ? 'Target met! 🎯' : `${3 - cardioSessions} more to goal`}
              </div>
            </div>
          </div>

          {/* Wellness averages */}
          <div className="bg-gray-800 rounded-xl p-4">
            <h3 className="text-yellow-400 text-sm font-semibold uppercase tracking-wide mb-3">
              Avg Wellness Scores
            </h3>
            <div className="space-y-2">
              {WELLNESS_KEYS.map((key) => {
                const avg = avgWellness[key];
                const prev = prevAvgWellness?.[key];
                const diff = prev && avg !== '—' ? (parseFloat(avg) - parseFloat(prev)).toFixed(1) : null;
                return (
                  <div key={key} className="flex items-center gap-3">
                    <span className="text-xs text-gray-400 w-20">{LABELS[key]}</span>
                    <div className="flex-1 bg-gray-700 rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full"
                        style={{
                          width: avg !== '—' ? `${(parseFloat(avg) / 10) * 100}%` : '0%',
                          background: COLORS[key],
                        }}
                      />
                    </div>
                    <span className="text-sm font-bold" style={{ color: COLORS[key], width: '2rem' }}>
                      {avg}
                    </span>
                    {diff !== null && (
                      <span className={`text-xs ${parseFloat(diff) > 0 ? (key === 'jointPain' || key === 'bloating' ? 'text-red-400' : 'text-green-400') : (key === 'jointPain' || key === 'bloating' ? 'text-green-400' : 'text-red-400')}`}>
                        {parseFloat(diff) > 0 ? '↑' : '↓'}{Math.abs(diff)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Weight */}
          {weightChange !== null && (
            <div className="bg-gray-800 rounded-xl p-4">
              <h3 className="text-teal-400 text-sm font-semibold uppercase tracking-wide mb-2">Weight Change</h3>
              <div className={`text-2xl font-bold ${parseFloat(weightChange) < 0 ? 'text-green-400' : parseFloat(weightChange) > 0 ? 'text-red-400' : 'text-gray-400'}`}>
                {parseFloat(weightChange) > 0 ? '+' : ''}{weightChange} lbs
              </div>
              <div className="text-xs text-gray-500 mt-0.5">
                {weekStartWeight} → {weekEndWeight} lbs this week
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
