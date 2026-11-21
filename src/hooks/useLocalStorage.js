import { useState, useEffect } from 'react';

/**
 * Custom hook to sync React state with browser localStorage.
 * 
 * @param {string} key - The localStorage key name
 * @param {*} initialValue - The fallback value if no data exists in localStorage
 * @returns {[any, Function]} - [storedValue, setValue]
 * 
 * Note on Storage Limits:
 * Browser localStorage generally has a quota of ~5MB per domain.
 * When saving images, always ensure they are compressed or small data URLs.
 * If quota is exceeded, an error is caught and logged safely.
 */
export function useLocalStorage(key, initialValue) {
  // 1. Initialize state by reading from localStorage once on mount
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item !== null) {
        return JSON.parse(item);
      }
      // First time loading: seed with initialValue and save to localStorage
      window.localStorage.setItem(key, JSON.stringify(initialValue));
      return initialValue;
    } catch (error) {
      console.warn(`[useLocalStorage] Error reading key "${key}":`, error);
      return initialValue;
    }
  });

  // 2. Wrap state setter to automatically update localStorage
  const setValue = (value) => {
    try {
      // Allow value to be a function (same API as standard useState)
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      setStoredValue(valueToStore);

      const serialized = JSON.stringify(valueToStore);
      // Check approximate byte size
      const approxSizeKb = Math.round(serialized.length / 1024);
      if (approxSizeKb > 4000) {
        console.warn(`[useLocalStorage] Warning: Storing ${approxSizeKb} KB. Browser localStorage limit is ~5000 KB.`);
      }

      window.localStorage.setItem(key, serialized);
    } catch (error) {
      if (error.name === 'QuotaExceededError' || error.code === 22) {
        console.error(
          '[useLocalStorage] LocalStorage Quota Exceeded! ' +
          'Tip: Upload smaller images or clear older records.',
          error
        );
        alert('Warning: LocalStorage limit reached. Try using smaller images.');
      } else {
        console.error(`[useLocalStorage] Error setting key "${key}":`, error);
      }
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
