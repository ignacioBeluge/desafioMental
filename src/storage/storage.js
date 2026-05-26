import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  HISTORY:   'mentalcalc_history',
  HIGHSCORE: 'mentalcalc_highscore',
};

export const saveSession = async (session) => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.HISTORY);
    const history = raw ? JSON.parse(raw) : [];
    history.unshift(session);
    await AsyncStorage.setItem(KEYS.HISTORY, JSON.stringify(history.slice(0, 50)));
  } catch (e) {
    console.error('Error guardando sesión:', e);
  }
};

export const getHistory = async () => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const updateHighScore = async (score) => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.HIGHSCORE);
    const current = raw ? parseInt(raw) : 0;
    if (score > current) {
      await AsyncStorage.setItem(KEYS.HIGHSCORE, String(score));
      return true;
    }
    return false;
  } catch (e) {
    return false;
  }
};

export const getHighScore = async () => {
  try {
    const raw = await AsyncStorage.getItem(KEYS.HIGHSCORE);
    return raw ? parseInt(raw) : 0;
  } catch (e) {
    return 0;
  }
};

export const clearAll = async () => {
  await AsyncStorage.multiRemove([KEYS.HISTORY, KEYS.HIGHSCORE]);
};