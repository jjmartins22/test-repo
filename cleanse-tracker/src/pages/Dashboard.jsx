import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { getAllDays, getDayNumber, addDays, formatDate, getTotalProtein, isFullyCompliant } from '../utils/storage';

const WELLNESS_KEYS = [
  { key: 'energy', label: 'Energy', color: '#f59e0b' },
  { key: 'jointPain', label: 'Joint Pain', color: '#ef4444' },
  { key: 'bloating', label: 'Bloating', color: '#8b5cf6' },
  { key: 'sleepQuality', label: 'Sleep', color: '#3b82f6' },
  { key: 'mood', label: 'Mood', color: '#10b981' },
];

export default function Dashboard({ profile }) {
  const start = new Date(profile.startDate);
  const allDays = getAllDays();

  const chartData = Array.from({ length: 14 }, (_, i) => {
    const date = formatDate(addDays(start, i));
    const day = allDays[date];
    const dayNum = `D${i + 1}`;
    if (!day) return { day: dayNum };
    const protein = getTotalProtein(day.meals);
    const proteinPct = Math.round((protein / profile.proteinTarget) * 100);
    const hydrationPct = Math.round(((day.hydration?.cups || 0) / 16) * 100);
    return {
      day: dayNum,
      energy: day.wellness?.energy,
      jointPain: day.wellness?.jointPain,
      bloating: day.wellness?.bloating,
      sleepQuality: day.wellness?.sleepQuality,
      mood: day.wellness?.mood,
      weight: day.weight ? parseFloat(day.weight) : undefined,
      proteinPct,
      hydrationPct,
      compliant: isFullyCompliant(day.elimination) ? 1 : 0,
      training: day.training?.muscleGroups?.length > 0 && !day.training?.muscleGroups?.includes('Rest Day') ? 1 : 0,
      cardio: day.cardio?.type !== 'Rest' && day.cardio?.duration ? 1 : 0,
    };
  });

  // Compliance streak
  const today = formatDate(new Date());
  let streak = 0;
  for (let i = 13; i >= 0; i--) {
    const date = formatDate(addDays(start, i));
    if (new Date(date) > new Date(today)) continue;
    const day = allDays[date];
    if (day && isFullyCompliant(day.elimination)) {
      streak++;
    } else {
      break;
    }
  }

  const totalCompliant = chartData.filter((d) => d.compliant === 1).length;
  const totalTraining = chartData.filter((d) => d.training === 1).length;
  const totalCardio = chartData.filter((d) => d.cardio === 1).length;
  const daysLogged = chartData.filter((d) => d.energy !== undefined).length;

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-gray-900 border border-gray-600 rounded-lg p-2 text-xs">
        <p className="text-gray-300 font-bold mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.dataKey} style={{ color: p.color }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  };

  return (
    <div className="px-4 pb-24 space-y-5 mt-4">
      <h1 className="text-xl font-bold text-white">Progress Dashboard</h1>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Compliance Streak" value={`${streak} days`} color="text-green-400" icon="🔥" />
        <StatCard label="Days Compliant" value={`${totalCompliant}/14`} color="text-teal-400" icon="✅" />
        <StatCard label="Training Sessions" value={`${totalTraining} sessions`} color="text-green-400" icon="💪" />
        <StatCard label="Cardio Sessions" value={`${totalCardio} sessions`} color="text-blue-400" icon="🏃" />
      </div>

      {/* Wellness trends */}
      <ChartCard title="Wellness Scores (1-10)">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 10 }} />
            <YAxis domain={[1, 10]} tick={{ fill: '#9ca3af', fontSize: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            {WELLNESS_KEYS.map(({ key, label, color }) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={color}
                strokeWidth={2}
                dot={{ r: 3, fill: color }}
                connectNulls
                name={label}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-2 mt-2">
          {WELLNESS_KEYS.map(({ label, color }) => (
            <div key={label} className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full" style={{ background: color }} />
              <span className="text-xs text-gray-400">{label}</span>
            </div>
          ))}
        </div>
      </ChartCard>

      {/* Weight trend */}
      {chartData.some((d) => d.weight) && (
        <ChartCard title="Weight Trend (lbs)">
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 10 }} />
              <YAxis
                domain={['auto', 'auto']}
                tick={{ fill: '#9ca3af', fontSize: 10 }}
              />
              <Tooltip content={<CustomTooltip />} />
              {profile.startingWeight && (
                <ReferenceLine y={parseFloat(profile.startingWeight)} stroke="#6b7280" strokeDasharray="4 4" />
              )}
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#16697a"
                strokeWidth={2}
                dot={{ r: 4, fill: '#16697a' }}
                connectNulls
                name="Weight"
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      {/* Protein adherence */}
      <ChartCard title="Protein Adherence (%)">
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 10 }} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={100} stroke="#2d6a4f" strokeDasharray="4 4" />
            <Bar
              dataKey="proteinPct"
              name="Protein %"
              fill="#16697a"
              radius={[3, 3, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Hydration */}
      <ChartCard title="Hydration Adherence (%)">
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 10 }} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={100} stroke="#3b82f6" strokeDasharray="4 4" />
            <Bar dataKey="hydrationPct" name="Hydration %" fill="#3b82f6" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Compliance per day */}
      <ChartCard title="Daily Elimination Compliance">
        <div className="grid grid-cols-7 gap-1.5">
          {chartData.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1">
              <div
                className={`w-full aspect-square rounded-md flex items-center justify-center text-xs font-bold ${
                  d.compliant === 1
                    ? 'bg-green-700 text-white'
                    : d.energy !== undefined
                    ? 'bg-red-900/50 text-red-400'
                    : 'bg-gray-800 text-gray-600'
                }`}
              >
                {d.compliant === 1 ? '✓' : d.energy !== undefined ? '✗' : '–'}
              </div>
              <span className="text-xs text-gray-500">{d.day}</span>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
}

function StatCard({ label, value, color, icon }) {
  return (
    <div className="bg-gray-800 rounded-xl p-3">
      <div className="flex items-center gap-2 mb-1">
        <span className="text-lg">{icon}</span>
        <span className="text-xs text-gray-400">{label}</span>
      </div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <h3 className="text-sm font-semibold text-gray-300 mb-3">{title}</h3>
      {children}
    </div>
  );
}
