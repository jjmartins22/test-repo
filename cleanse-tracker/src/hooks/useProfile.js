import { useState, useEffect } from 'react';
import { getProfile, saveProfile } from '../utils/storage';

export function useProfile() {
  const [profile, setProfile] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
    setLoaded(true);
  }, []);

  const updateProfile = (data) => {
    saveProfile(data);
    setProfile(data);
  };

  return { profile, updateProfile, loaded };
}
