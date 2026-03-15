import { useState, useEffect } from 'react';
import { getDayData, saveDayData } from '../utils/storage';

export function useDayData(dateStr) {
  const [dayData, setDayData] = useState(null);

  useEffect(() => {
    if (dateStr) {
      setDayData(getDayData(dateStr));
    }
  }, [dateStr]);

  const updateDayData = (updater) => {
    setDayData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      saveDayData(dateStr, next);
      return next;
    });
  };

  return { dayData, updateDayData };
}
