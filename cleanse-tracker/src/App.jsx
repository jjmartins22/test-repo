import { useState, useEffect } from 'react';
import { useProfile } from './hooks/useProfile';
import { formatDate, addDays, getDayNumber } from './utils/storage';
import Setup from './pages/Setup';
import DailyTracker from './pages/DailyTracker';
import Dashboard from './pages/Dashboard';
import WeeklySummary from './pages/WeeklySummary';
import FinalResults from './pages/FinalResults';
import Settings from './pages/Settings';

const NAV_ITEMS = [
  { id: 'today', icon: '📋', label: 'Today' },
  { id: 'dashboard', icon: '📊', label: 'Progress' },
  { id: 'week1', label: 'Week 1', shortIcon: 'W1' },
  { id: 'week2', label: 'Week 2', shortIcon: 'W2' },
  { id: 'results', icon: '🏆', label: 'Results' },
  { id: 'settings', icon: '⚙️', label: 'Settings' },
];

export default function App() {
  const { profile, updateProfile, loaded } = useProfile();
  const [page, setPage] = useState('today');
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));

  useEffect(() => {
    if (profile) {
      const today = formatDate(new Date());
      const start = new Date(profile.startDate);
      const end = addDays(start, 13);
      const todayDate = new Date(today);
      if (todayDate >= start && todayDate <= end) {
        setSelectedDate(today);
      } else if (todayDate < start) {
        setSelectedDate(formatDate(start));
      } else {
        setSelectedDate(formatDate(end));
      }
    }
  }, [profile?.startDate]);

  const handleReset = () => {
    localStorage.clear();
    window.location.reload();
  };

  if (!loaded) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!profile) {
    return <Setup onComplete={updateProfile} />;
  }

  const startDate = new Date(profile.startDate);
  const day14Date = addDays(startDate, 13);
  const today = new Date();
  const resultsUnlocked = today >= day14Date;

  const currentDayNum = Math.min(14, Math.max(1, getDayNumber(profile.startDate, formatDate(new Date()))));

  const renderPage = () => {
    switch (page) {
      case 'today':
        return (
          <DailyTracker
            profile={profile}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
        );
      case 'dashboard':
        return <Dashboard profile={profile} />;
      case 'week1':
        return <WeeklySummary profile={profile} week={1} />;
      case 'week2':
        return <WeeklySummary profile={profile} week={2} />;
      case 'results':
        return resultsUnlocked ? (
          <FinalResults profile={profile} />
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-500 px-8 text-center mt-8">
            <div className="text-4xl mb-3">🔒</div>
            <div className="text-white font-semibold mb-1">Results unlock on Day 14</div>
            <div className="text-sm">
              {new Date(formatDate(day14Date) + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
              {' — '}
              {Math.max(0, Math.ceil((day14Date - today) / (1000 * 60 * 60 * 24)))} days to go
            </div>
          </div>
        );
      case 'settings':
        return (
          <Settings
            profile={profile}
            onUpdateProfile={updateProfile}
            onReset={handleReset}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 max-w-2xl mx-auto relative">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-700 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <span className="text-lg">🌿</span>
          <div>
            <h1 className="text-sm font-bold text-white leading-none">Cleanse Tracker</h1>
            <p className="text-xs text-gray-500 leading-none mt-0.5">
              {profile.name} · {profile.proteinTarget}g protein/day
            </p>
          </div>
        </div>
        <div className="text-xs bg-teal-900 text-teal-300 px-2.5 py-1 rounded-full font-medium">
          Day {currentDayNum} / 14
        </div>
      </header>

      {/* Page content */}
      <main className="overflow-y-auto">
        {renderPage()}
      </main>

      {/* Bottom navigation */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-gray-900 border-t border-gray-700 z-20 safe-bottom">
        <div className="flex">
          {NAV_ITEMS.map(({ id, icon, shortIcon, label }) => {
            const isActive = page === id;
            const isLocked = id === 'results' && !resultsUnlocked;
            return (
              <button
                key={id}
                onClick={() => setPage(id)}
                className={`flex-1 flex flex-col items-center py-2 px-1 transition-colors ${
                  isActive
                    ? 'text-teal-400'
                    : isLocked
                    ? 'text-gray-700'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                {shortIcon ? (
                  <span className={`text-xs font-bold leading-none mb-0.5 ${isActive ? 'text-teal-400' : 'text-gray-500'}`}>
                    {shortIcon}
                  </span>
                ) : (
                  <span className="text-base leading-none">{icon}</span>
                )}
                <span className="text-xs mt-0.5">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
