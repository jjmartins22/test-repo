export const STORAGE_KEYS = {
  PROFILE: 'cleanse_profile',
  DAYS: 'cleanse_days',
};

export function getProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveProfile(profile) {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
}

export function getAllDays() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DAYS);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getDayData(dateStr) {
  const all = getAllDays();
  return all[dateStr] || createEmptyDay();
}

export function saveDayData(dateStr, data) {
  const all = getAllDays();
  all[dateStr] = data;
  localStorage.setItem(STORAGE_KEYS.DAYS, JSON.stringify(all));
}

export function exportData() {
  return {
    profile: getProfile(),
    days: getAllDays(),
    exportedAt: new Date().toISOString(),
  };
}

export function createEmptyDay() {
  return {
    elimination: {
      noDairy: false,
      noGluten: false,
      noAddedSugar: false,
      noSeedOils: false,
    },
    meals: {
      breakfast: { description: '', protein: '' },
      postWorkout: { description: '', protein: '' },
      lunch: { description: '', protein: '' },
      dinner: { description: '', protein: '' },
      snacks: { description: '', protein: '' },
    },
    favoriteMeals: [],
    training: {
      muscleGroups: [],
      keyLifts: '',
      duration: '',
      rpe: 5,
    },
    cardio: {
      type: 'Rest',
      duration: '',
      hrZone: '',
      notes: '',
    },
    hydration: {
      cups: 0, // each cup = 8oz
    },
    supplements: {
      turmeric: false,
      ginger: false,
      fishOil: false,
      boneBroth: false,
      tartCherry: false,
      collagen: false,
    },
    wellness: {
      energy: 5,
      jointPain: 5,
      bloating: 5,
      sleepQuality: 5,
      mood: 5,
      cravingsNotes: '',
    },
    notes: '',
    weight: '',
  };
}

export function formatDate(date) {
  return date.toISOString().split('T')[0];
}

export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function getDayNumber(startDateStr, currentDateStr) {
  const start = new Date(startDateStr);
  const current = new Date(currentDateStr);
  const diff = Math.floor((current - start) / (1000 * 60 * 60 * 24));
  return diff + 1;
}

export function getTotalProtein(meals) {
  return Object.values(meals).reduce((sum, m) => {
    const p = parseFloat(m.protein);
    return sum + (isNaN(p) ? 0 : p);
  }, 0);
}

export function getProteinColor(total, target) {
  const pct = total / target;
  if (pct >= 1) return 'text-green-400';
  if (pct >= 0.8) return 'text-yellow-400';
  return 'text-red-400';
}

export function isFullyCompliant(elimination) {
  return Object.values(elimination).every(Boolean);
}
