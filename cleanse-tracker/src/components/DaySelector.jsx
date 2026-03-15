import { addDays, formatDate, getDayNumber } from '../utils/storage';

const DAYS = 14;

export default function DaySelector({ startDate, selectedDate, onSelectDate }) {
  const start = new Date(startDate);
  const today = formatDate(new Date());

  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = addDays(start, i);
    const dateStr = formatDate(d);
    const dayNum = i + 1;
    return { dateStr, dayNum, d };
  });

  const selectedIdx = days.findIndex((d) => d.dateStr === selectedDate);

  return (
    <div className="bg-gray-900 border-b border-gray-700">
      <div className="flex items-center px-4 py-2 gap-2">
        <button
          onClick={() => {
            const idx = days.findIndex((d) => d.dateStr === selectedDate);
            if (idx > 0) onSelectDate(days[idx - 1].dateStr);
          }}
          className="p-1 text-gray-400 hover:text-white disabled:opacity-30"
          disabled={selectedIdx === 0}
        >
          ◀
        </button>

        <div className="flex-1 overflow-x-auto scrollbar-hide">
          <div className="flex gap-1 min-w-max">
            {days.map(({ dateStr, dayNum, d }) => {
              const isSelected = dateStr === selectedDate;
              const isToday = dateStr === today;
              const isPast = new Date(dateStr) < new Date(today);
              const isFuture = new Date(dateStr) > new Date(today);

              return (
                <button
                  key={dateStr}
                  onClick={() => onSelectDate(dateStr)}
                  className={`flex flex-col items-center px-2 py-1.5 rounded-lg min-w-[48px] transition-all ${
                    isSelected
                      ? 'bg-teal-700 text-white'
                      : isToday
                      ? 'bg-teal-900/50 text-teal-300 border border-teal-600'
                      : isFuture
                      ? 'text-gray-600'
                      : 'text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  <span className="text-xs font-bold">D{dayNum}</span>
                  <span className="text-xs">
                    {d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => {
            const idx = days.findIndex((d) => d.dateStr === selectedDate);
            if (idx < DAYS - 1) onSelectDate(days[idx + 1].dateStr);
          }}
          className="p-1 text-gray-400 hover:text-white disabled:opacity-30"
          disabled={selectedIdx === DAYS - 1}
        >
          ▶
        </button>
      </div>

      {selectedDate && (
        <div className="text-center pb-2 text-sm text-gray-400">
          Day {getDayNumber(startDate, selectedDate)} —{' '}
          {new Date(selectedDate + 'T12:00:00').toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
          {selectedDate === today && (
            <span className="ml-2 text-xs bg-teal-700 text-white px-2 py-0.5 rounded-full">
              Today
            </span>
          )}
        </div>
      )}
    </div>
  );
}
