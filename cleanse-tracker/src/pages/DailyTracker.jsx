import { useEffect } from 'react';
import { useDayData } from '../hooks/useDayData';
import { formatDate, getDayData, saveDayData } from '../utils/storage';
import DaySelector from '../components/DaySelector';
import EliminationSection from '../components/EliminationSection';
import MealsSection from '../components/MealsSection';
import TrainingSection from '../components/TrainingSection';
import CardioSection from '../components/CardioSection';
import HydrationSection from '../components/HydrationSection';
import SupplementsSection from '../components/SupplementsSection';
import WellnessSection from '../components/WellnessSection';

export default function DailyTracker({ profile, selectedDate, onSelectDate }) {
  const { dayData, updateDayData } = useDayData(selectedDate);
  const todayDate = formatDate(new Date());

  const handleCopyMeal = (mealKey, meal) => {
    const todayData = getDayData(todayDate);
    const updatedMeals = { ...todayData.meals, [mealKey]: { ...meal } };
    const newTodayData = { ...todayData, meals: updatedMeals };
    saveDayData(todayDate, newTodayData);
    if (selectedDate === todayDate) {
      updateDayData({ meals: updatedMeals });
    }
    alert(`Copied to today's ${mealKey}!`);
  };

  if (!dayData) {
    return (
      <div className="flex items-center justify-center h-40">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  const isFuture = new Date(selectedDate) > new Date(todayDate);

  return (
    <div>
      <DaySelector
        startDate={profile.startDate}
        selectedDate={selectedDate}
        onSelectDate={onSelectDate}
      />

      {isFuture ? (
        <div className="flex flex-col items-center justify-center h-40 text-gray-500">
          <div className="text-3xl mb-2">🔒</div>
          <div>This day hasn't started yet</div>
        </div>
      ) : (
        <div className="px-4 pb-24 space-y-4 mt-4">
          {/* Weight for today */}
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-gray-300 font-semibold text-sm uppercase tracking-wide">
                Today's Weight
              </h2>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={dayData.weight}
                  onChange={(e) => updateDayData({ weight: e.target.value })}
                  placeholder={profile.startingWeight || '185'}
                  className="w-24 bg-gray-900 border border-gray-600 rounded-lg px-3 py-1.5 text-sm text-gray-200 text-right focus:border-teal-500"
                />
                <span className="text-gray-500 text-sm">lbs</span>
              </div>
            </div>
            {dayData.weight && profile.startingWeight && (
              <div className="mt-1 text-right">
                {(() => {
                  const diff = parseFloat(dayData.weight) - parseFloat(profile.startingWeight);
                  return (
                    <span className={`text-sm ${diff < 0 ? 'text-green-400' : diff > 0 ? 'text-red-400' : 'text-gray-400'}`}>
                      {diff > 0 ? '+' : ''}{diff.toFixed(1)} lbs from start
                    </span>
                  );
                })()}
              </div>
            )}
          </div>

          <EliminationSection
            data={dayData.elimination}
            onChange={(elimination) => updateDayData({ elimination })}
          />

          <MealsSection
            data={dayData.meals}
            onChange={(meals) => updateDayData({ meals })}
            proteinTarget={profile.proteinTarget}
            onCopyMeal={handleCopyMeal}
            todayDate={todayDate}
            selectedDate={selectedDate}
          />

          <TrainingSection
            data={dayData.training}
            onChange={(training) => updateDayData({ training })}
          />

          <CardioSection
            data={dayData.cardio}
            onChange={(cardio) => updateDayData({ cardio })}
          />

          <HydrationSection
            data={dayData.hydration}
            onChange={(hydration) => updateDayData({ hydration })}
          />

          <SupplementsSection
            data={dayData.supplements}
            onChange={(supplements) => updateDayData({ supplements })}
          />

          <WellnessSection
            data={dayData.wellness}
            onChange={(wellness) => updateDayData({ wellness })}
          />

          {/* Daily Notes */}
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-gray-300 font-semibold text-sm uppercase tracking-wide mb-2">
              Daily Journal
            </h2>
            <textarea
              value={dayData.notes}
              onChange={(e) => updateDayData({ notes: e.target.value })}
              placeholder="How do you feel today? Any observations, wins, or challenges..."
              rows={4}
              className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 resize-none focus:border-teal-500"
            />
          </div>
        </div>
      )}
    </div>
  );
}
